'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import FitmaxLayout from '@/components/FitmaxLayout';
import { getTrainers, Trainer } from '@/lib/services/trainers';

export default function Trainers() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrainers = async () => {
      try {
        const data = await getTrainers();
        setTrainers(data);
      } catch (error) {
        console.error('Failed to load trainers:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTrainers();
  }, []);

  return (
    <FitmaxLayout>
      {/* Header Title / Breadcrumb */}
      <section
        className="s-header-title"
        style={{ backgroundImage: 'url(/assets/img/bg-1-min.png)' }}
      >
        <div className="container">
          <h1 className="title">Trainers</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>Trainers</li>
          </ul>
        </div>
      </section>

      {/* Trainers Section */}
      <section
        className="s-out-trainer"
        style={{ backgroundImage: 'url(/assets/img/bg-contacts.svg)' }}
      >
        <div className="container">
          <h2 className="title-decor">
            Our <span>Trainers</span>
          </h2>
          <p className="slogan">
            Maecenas consequat ex id lobortis venenatis. Mauris id erat enim.
            Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.
          </p>
          <div className="row">
            {loading ? (
              <div className="col-12 text-center">
                <p>Loading trainers...</p>
              </div>
            ) : trainers.length === 0 ? (
              <div className="col-12 text-center">
                <p>No trainers available at the moment.</p>
              </div>
            ) : (
              trainers.map((trainer) => (
                <div key={trainer.id} className="col-md-6 out-trainer-col">
                  <div className="out-trainer-item">
                    <a href="#" className="out-trainer-img">
                      <img
                        className="rx-lazy"
                        src="/assets/img/placeholder-all.png"
                        data-src={trainer.image_url || '/assets/img/placeholder-all.png'}
                        alt={trainer.name}
                      />
                    </a>
                    <div className="out-trainer-info">
                      <h3>
                        <a href="#">{trainer.name}</a>
                      </h3>
                      <div className="prof">{trainer.specialization || 'Fitness Trainer'}</div>
                      <p>{trainer.bio || 'Professional fitness trainer'}</p>
                      <ul className="social-list">
                        <li>
                          <a target="_blank" href="https://www.facebook.com">
                            <i className="fa fa-facebook" aria-hidden="true"></i>
                          </a>
                        </li>
                        <li>
                          <a target="_blank" href="https://twitter.com">
                            <i className="fa fa-twitter" aria-hidden="true"></i>
                          </a>
                        </li>
                        <li>
                          <a target="_blank" href="https://www.youtube.com">
                            <i className="fa fa-youtube" aria-hidden="true"></i>
                          </a>
                        </li>
                        <li>
                          <a target="_blank" href="https://www.instagram.com">
                            <i className="fa fa-instagram" aria-hidden="true"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
