import { Head, Link } from '@inertiajs/react';
import FitmaxLayout from '@/layouts/FitmaxLayout';

interface Trainer {
  id: number;
  name: string;
  slug: string;
  specialty: string;
  bio: string | null;
  image: string | null;
  facebook_url: string | null;
  twitter_url: string | null;
  youtube_url: string | null;
  instagram_url: string | null;
  is_active: boolean;
  order: number;
}

interface Props {
  trainers: Trainer[];
}

export default function Trainer({ trainers }: Props) {
  return (
    <FitmaxLayout>
      <Head title="Trainer - Fitmax" />

      {/* Header Title / Breadcrumb */}
      <section
        className="s-header-title"
        style={{ backgroundImage: 'url(/assets/img/bg-1-min.png)' }}
      >
        <div className="container">
          <h1 className="title">Trainer</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>Trainer</li>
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
            Our <span>Trainer</span>
          </h2>
          <p className="slogan">
            Maecenas consequat ex id lobortis venenatis. Mauris id erat enim.
            Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.
          </p>
          <div className="row">
            {trainers.map((trainer) => (
              <div key={trainer.id} className="col-md-6 out-trainer-col">
                <div className="out-trainer-item">
                  <a href="#" className="out-trainer-img">
                    <img
                      className="rx-lazy"
                      src="/assets/img/placeholder-all.png"
                      data-src={trainer.image || '/assets/img/placeholder-all.png'}
                      alt={trainer.name}
                    />
                  </a>
                  <div className="out-trainer-info">
                    <h3>
                      <a href="#">{trainer.name}</a>
                    </h3>
                    <div className="prof">{trainer.specialty}</div>
                    <p>{trainer.bio}</p>
                    <ul className="social-list">
                      {trainer.facebook_url && (
                        <li>
                          <a target="_blank" href={trainer.facebook_url}>
                            <i className="fa fa-facebook" aria-hidden="true"></i>
                          </a>
                        </li>
                      )}
                      {trainer.twitter_url && (
                        <li>
                          <a target="_blank" href={trainer.twitter_url}>
                            <i className="fa fa-twitter" aria-hidden="true"></i>
                          </a>
                        </li>
                      )}
                      {trainer.youtube_url && (
                        <li>
                          <a target="_blank" href={trainer.youtube_url}>
                            <i className="fa fa-youtube" aria-hidden="true"></i>
                          </a>
                        </li>
                      )}
                      {trainer.instagram_url && (
                        <li>
                          <a target="_blank" href={trainer.instagram_url}>
                            <i className="fa fa-instagram" aria-hidden="true"></i>
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
