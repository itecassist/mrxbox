'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import FitmaxLayout from '@/components/FitmaxLayout';
import { getPrograms, Program } from '@/lib/services/programs';

export default function Programs() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPrograms = async () => {
      try {
        const data = await getPrograms();
        setPrograms(data);
      } catch (error) {
        console.error('Failed to load programs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPrograms();
  }, []);

  return (
    <FitmaxLayout>
      {/* Header Title / Breadcrumb */}
      <section
        className="s-header-title"
        style={{ backgroundImage: 'url(/assets/img/bg-1-min.png)' }}
      >
        <div className="container">
          <h1 className="title">Programs</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>Programs</li>
          </ul>
        </div>
      </section>

      {/* Program Content */}
      <section className="s-our-programs">
        <div className="container">
          <h2 className="title-decor">
            Our <span>Programs</span>
          </h2>
          <p className="slogan">
            Maecenas consequat ex id lobortis venenatis. Mauris id erat enim.
            Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.
          </p>
          <div className="row">
            {loading ? (
              <div className="col-12 text-center">
                <p>Loading programs...</p>
              </div>
            ) : programs.length === 0 ? (
              <div className="col-12 text-center">
                <p>No programs available at the moment.</p>
              </div>
            ) : (
              programs.map((program) => (
                <div key={program.id} className="col-sm-6 col-md-3 program-col">
                  <div className="program-item">
                    <div
                      className="program-item-front"
                      style={{
                        backgroundImage: `url(${
                          program.image_url || '/assets/img/placeholder-all.png'
                        })`,
                      }}
                    >
                      <div className="program-item-inner">
                        <h3>{program.title}</h3>
                      </div>
                    </div>
                    <div
                      className="program-item-back"
                      style={{
                        backgroundImage: `url(${
                          program.image_url || '/assets/img/placeholder-all.png'
                        })`,
                      }}
                    >
                      <div className="program-item-inner">
                        <h3>{program.title}</h3>
                        <a href="#" className="btn">
                          More
                        </a>
                      </div>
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
