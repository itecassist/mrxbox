import { Head, Link } from '@inertiajs/react';
import FitmaxLayout from '@/layouts/FitmaxLayout';

export default function Contacts() {
  return (
    <FitmaxLayout>
      <Head title="Contacts - Fitmax" />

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
          {/* You can integrate Google Maps or any other map service here */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30596698663!2d-74.25987368715491!3d40.69714941680757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1639586234567!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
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
                      <a href="tel:18004886040">1-800-488-6040</a>
                    </li>
                    <li>
                      <a href="tel:18005784090">1-800-578-4090</a>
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
                      <a href="mailto:team@gmail.com">team@gmail.com</a>
                    </li>
                    <li>
                      <a href="mailto:help@gmail.com">help@gmail.com</a>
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
                      <span>London, Street 225 r.21</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-7 col-lg-8">
              <form className="contact-form">
                <div className="row">
                  <div className="col-md-6">
                    <input
                      className="inp-form"
                      type="text"
                      name="name"
                      placeholder="Name"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      className="inp-form"
                      type="email"
                      name="email"
                      placeholder="E-mail"
                      required
                    />
                  </div>
                  <div className="col-md-12">
                    <input
                      className="inp-form"
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      required
                    />
                  </div>
                  <div className="col-md-12">
                    <textarea
                      className="inp-form"
                      name="message"
                      placeholder="Message"
                      required
                    ></textarea>
                  </div>
                </div>
                <button type="submit" className="btn">
                  Send message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
