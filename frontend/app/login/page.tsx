'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import FitmaxLayout from '@/components/FitmaxLayout';
import { login } from '@/lib/auth';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, password);
      
      // Redirect based on user role
      if (user.role === 'admin') {
        router.push('/admin/dashboard');
      } else {
        router.push('/client/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FitmaxLayout>
      {/* Header Title / Breadcrumb */}
      <section
        className="s-header-title"
        style={{ backgroundImage: 'url(/assets/img/bg-1-min.png)' }}
      >
        <div className="container">
          <h1 className="title">Login</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>Login</li>
          </ul>
        </div>
      </section>

      <section
        className="s-contacts"
        style={{ backgroundImage: 'url(/assets/img/bg-contacts.svg)' }}
      >
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-8 offset-lg-2">
              <div className="contact-form">
                <h2 className="title-decor">Login to Your <span>Account</span></h2>
                
                {error && (
                  <div style={{
                    padding: '15px',
                    marginBottom: '20px',
                    backgroundColor: '#f23849',
                    color: '#fff',
                    borderRadius: '4px'
                  }}>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="input-wrp">
                    <input
                      type="email"
                      placeholder="Email *"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <div className="input-wrp">
                    <input
                      type="password"
                      placeholder="Password *"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="btn"
                    disabled={loading}
                  >
                    <span>{loading ? 'Logging in...' : 'Login'}</span>
                  </button>
                </form>

                <div style={{ marginTop: '30px', textAlign: 'center' }}>
                  <p>Don't have an account? <Link href="/register" style={{ color: '#f23849', fontWeight: 'bold' }}>Register here</Link></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
