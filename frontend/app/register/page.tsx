'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import FitmaxLayout from '@/components/FitmaxLayout';
import { register } from '@/lib/auth';

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== passwordConfirmation) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const user = await register(name, email, password, passwordConfirmation);
      
      // Redirect based on user role (new registrations default to 'client')
      if (user.role === 'admin') {
        router.push('/admin/dashboard');
      } else {
        router.push('/client/dashboard');
      }
    } catch (err: any) {
      const message = err.response?.data?.message || 'Registration failed. Please try again.';
      const errors = err.response?.data?.errors;
      
      if (errors) {
        const errorMessages = Object.values(errors).flat().join(' ');
        setError(errorMessages as string);
      } else {
        setError(message);
      }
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
          <h1 className="title">Register</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>Register</li>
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
                <h2 className="title-decor">Create Your <span>Account</span></h2>
                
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
                      type="text"
                      placeholder="Full Name *"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={loading}
                    />
                  </div>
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
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <div className="input-wrp">
                    <input
                      type="password"
                      placeholder="Confirm Password *"
                      required
                      minLength={8}
                      value={passwordConfirmation}
                      onChange={(e) => setPasswordConfirmation(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="btn"
                    disabled={loading}
                  >
                    <span>{loading ? 'Creating Account...' : 'Register'}</span>
                  </button>
                </form>

                <div style={{ marginTop: '30px', textAlign: 'center' }}>
                  <p>Already have an account? <Link href="/login" style={{ color: '#f23849', fontWeight: 'bold' }}>Login here</Link></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
