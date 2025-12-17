import { Head, Link } from '@inertiajs/react';
import FitmaxLayout from '@/layouts/FitmaxLayout';

interface Program {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  image: string | null;
  image_back: string | null;
  is_active: boolean;
  order: number;
}

interface Props {
  programs: Program[];
}

export default function Program({ programs }: Props) {
  return (
    <FitmaxLayout>
      <Head title="Program - Fitmax" />

      {/* Header Title / Breadcrumb */}
      <section
        className="s-header-title"
        style={{ backgroundImage: 'url(/assets/img/bg-1-min.png)' }}
      >
        <div className="container">
          <h1 className="title">Program</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>Program</li>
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
            {programs.map((program) => (
              <div key={program.id} className="col-sm-6 col-md-3 program-col">
                <div className="program-item">
                  <div
                    className="program-item-front"
                    style={{ backgroundImage: `url(${program.image})` }}
                  >
                    <div className="program-item-inner">
                      <h3>{program.title}</h3>
                    </div>
                  </div>
                  <div
                    className="program-item-back"
                    style={{ backgroundImage: `url(${program.image_back})` }}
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
            ))}
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
