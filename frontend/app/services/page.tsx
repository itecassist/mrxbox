import { Metadata } from 'next';
import Link from 'next/link';
import FitmaxLayout from '@/components/FitmaxLayout';

export const metadata: Metadata = {
  title: 'Services - Mrxbox Fitness',
  description: 'Explore our fitness services and programs',
};

export default function Services() {
  return (
    <FitmaxLayout>
      {/* Header Title / Breadcrumb */}
      <section
        className="s-header-title"
        style={{ backgroundImage: 'url(/assets/img/bg-1-min.png)' }}
      >
        <div className="container">
          <h1 className="title">Services</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>Services</li>
          </ul>
        </div>
      </section>

      {/* Crossfit Services */}
      <section className="s-crossfit">
        <div className="container">
          <img
            src="/assets/img/group-circle-2.svg"
            alt="img"
            className="crossfit-icon-1"
          />
          <img
            src="/assets/img/line-red-1.svg"
            alt="img"
            className="crossfit-icon-2"
          />
          <img
            src="/assets/img/tringle-about-top.svg"
            alt="img"
            className="crossfit-icon-3"
          />
          <h2 className="title-decor">
            Welcome To <span>Crossfit</span>
          </h2>
          <p className="slogan">
            Maecenas consequat ex id lobortis venenatis. Mauris id erat enim.
            Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.
          </p>
          <div className="row">
            <div className="col-md-4 crossfit-col">
              <div className="crossfit-item">
                <img src="/assets/img/serv-1.svg" alt="img" />
                <h3>body bulding</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit
                  voluptatem accusantium doloremque laudantium, totam rem
                  aperiam.
                </p>
                <Link className="btn" href="/programs">
                  view Schedule
                </Link>
              </div>
            </div>
            <div className="col-md-4 crossfit-col">
              <div className="crossfit-item">
                <img src="/assets/img/serv-2.svg" alt="img" />
                <h3>group workouts</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit
                  voluptatem accusantium doloremque laudantium, totam rem
                  aperiam.
                </p>
                <Link className="btn" href="/programs">
                  view Schedule
                </Link>
              </div>
            </div>
            <div className="col-md-4 crossfit-col">
              <div className="crossfit-item">
                <img src="/assets/img/serv-3.svg" alt="img" />
                <h3>boxing</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit
                  voluptatem accusantium doloremque laudantium, totam rem
                  aperiam.
                </p>
                <Link className="btn" href="/programs">
                  view Schedule
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section
        className="s-our-programs"
        style={{ backgroundImage: 'url(/assets/img/bg-programs.jpg)' }}
      >
        <div className="mask"></div>
        <div
          className="our-programs-effect"
          style={{ backgroundImage: 'url(/assets/img/bg-programs.svg)' }}
        ></div>
        <div className="container">
          <h2 className="title-decor">
            Our <span>Programs</span>
          </h2>
          <p className="slogan">
            Maecenas consequat ex id lobortis venenatis. Mauris id erat enim.
            Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.
          </p>
          <div className="row">
            <div className="col-sm-6 col-md-3 program-col">
              <div className="program-item">
                <div
                  className="program-item-front"
                  style={{ backgroundImage: 'url(/assets/img/programs-1.jpg)' }}
                >
                  <div className="program-item-inner">
                    <h3>Personal trainer</h3>
                  </div>
                </div>
                <div
                  className="program-item-back"
                  style={{ backgroundImage: 'url(/assets/img/programs-1.jpg)' }}
                >
                  <div className="program-item-inner">
                    <h3>Personal trainer</h3>
                    <Link href="/programs" className="btn">
                      More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 program-col">
              <div className="program-item">
                <div
                  className="program-item-front"
                  style={{ backgroundImage: 'url(/assets/img/programs-2.jpg)' }}
                >
                  <div className="program-item-inner">
                    <h3>Free workout</h3>
                  </div>
                </div>
                <div
                  className="program-item-back"
                  style={{ backgroundImage: 'url(/assets/img/programs-2.jpg)' }}
                >
                  <div className="program-item-inner">
                    <h3>Free workout</h3>
                    <Link href="/programs" className="btn">
                      More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 program-col">
              <div className="program-item">
                <div
                  className="program-item-front"
                  style={{ backgroundImage: 'url(/assets/img/programs-3.jpg)' }}
                >
                  <div className="program-item-inner">
                    <h3>CrossFit</h3>
                  </div>
                </div>
                <div
                  className="program-item-back"
                  style={{ backgroundImage: 'url(/assets/img/programs-3.jpg)' }}
                >
                  <div className="program-item-inner">
                    <h3>CrossFit</h3>
                    <Link href="/programs" className="btn">
                      More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 program-col">
              <div className="program-item">
                <div
                  className="program-item-front"
                  style={{ backgroundImage: 'url(/assets/img/programs-4.jpg)' }}
                >
                  <div className="program-item-inner">
                    <h3>Martial Arts</h3>
                  </div>
                </div>
                <div
                  className="program-item-back"
                  style={{ backgroundImage: 'url(/assets/img/programs-4.jpg)' }}
                >
                  <div className="program-item-inner">
                    <h3>Martial Arts</h3>
                    <Link href="/programs" className="btn">
                      More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
