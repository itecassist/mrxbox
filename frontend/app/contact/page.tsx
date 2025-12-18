'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import FitmaxLayout from '@/components/FitmaxLayout';
import { submitContactForm } from '@/lib/services/contact';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await submitContactForm(formData);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <FitmaxLayout>
      {/* Header Title / Breadcrumb */}
      <section
        className="s-header-title"
        style={{ backgroundImage: 'url(/assets/img/bg-1-min.png)' }}
      >
        <div className="container">
          <h1 className="title">Contacts</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>Contacts</li>
          </ul>
        </div>
      </section>

      {/* Map Section */}
      <section className="s-map">
        <div id="map" className="cont-map google-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.513853318101!2d28.228726076196153!3d-26.17995766298843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95169530336969%3A0x7aeaacd502d00c3e!2s75%20N%20Rand%20Rd%2C%20Rocnic%20Industrial%20Park%2C%20Boksburg%2C%201459!5e0!3m2!1sen!2sza!4v1766025213676!5m2!1sen!2sza"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* Contacts Section */}
      <section
        className="s-contacts"
        style={{ backgroundImage: 'url(/assets/img/bg-contacts.svg)' }}
      >
        <div className="container">
          <h2 className="title-decor">
            Contact <span>Us</span>
          </h2>
          <p className="slogan">
            Maecenas consequat ex id lobortis venenatis. Mauris id erat enim.
            Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.
          </p>
          <div className="row">
            <div className="col-md-5 col-lg-4">
              <div className="contact-item">
                <div className="contact-item-left">
                  <img src="/assets/img/icon-1.svg" alt="img" />
                  <h4>need help</h4>
                </div>
                <div className="contact-item-right">
                  <ul className="contact-item-list">
                    <li>
                      <a href="tel:0648702456">064 870 2456</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-left">
                  <img src="/assets/img/icon-2.svg" alt="img" />
                  <h4>questions</h4>
                </div>
                <div className="contact-item-right">
                  <ul className="contact-item-list">
                    <li>
                      <a href="mailto:info@mrxbox.co.za">info@mrxbox.co.za</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-left">
                  <img src="/assets/img/icon-3.svg" alt="img" />
                  <h4>address</h4>
                </div>
                <div className="contact-item-right">
                  <ul className="contact-item-list">
                    <li>
                      <span>75 North Rand Road</span>
                      <span>Hughes</span>
                      <span>Boksburg, 1459</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-7 col-lg-8">
              {success && (
                <div className="alert alert-success mb-4">
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
              {error && (
                <div className="alert alert-danger mb-4">
                  {error}
                </div>
              )}
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6">
                    <input
                      className="inp-form"
                      type="text"
                      name="name"
                      placeholder="Name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      className="inp-form"
                      type="email"
                      name="email"
                      placeholder="E-mail"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-12">
                    <input
                      className="inp-form"
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-12">
                    <textarea
                      className="inp-form"
                      name="message"
                      placeholder="Message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <button type="submit" className="btn" disabled={loading}>
                  {loading ? 'Sending...' : 'Send message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
