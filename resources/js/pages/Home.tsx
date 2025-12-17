import { Head, Link } from '@inertiajs/react';
import FitmaxLayout from '@/layouts/FitmaxLayout';

export default function Home() {
  return (
    <FitmaxLayout>
      <Head title="Fitmax - Push Yourself" />

      {/* Hero Slider Section */}
      <section className="s-crossfit-slider">
        <div className="crossfit-slider">
          <div className="crossfit-slide">
            <div className="crossfit-slider-effect effect-1">
              <div data-hover-only="true" className="scene">
                <span
                  className="scene-item"
                  data-depth="0.2"
                  style={{ backgroundImage: 'url(/assets/img/effect-1.svg)' }}
                ></span>
              </div>
            </div>
            <div className="crossfit-slider-effect effect-2">
              <div data-hover-only="true" className="scene">
                <span
                  className="scene-item"
                  data-depth="0.4"
                  style={{ backgroundImage: 'url(/assets/img/effect-2.svg)' }}
                ></span>
              </div>
            </div>
            <div
              className="crossfit-slide-bg"
              style={{ backgroundImage: 'url(/assets/img/slide-1.jpg)' }}
            ></div>
            <div className="container">
              <div className="crossfit-slide-cover">
                <h2 className="title">
                  push <span>yourself</span>
                </h2>
                <p>
                  Maecenas consequat ex id lobortis venenatis. Mauris id erat
                  enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis
                  dapibus mi. Nunc venenatis sollicitudin nisl vel auctor.
                </p>
              </div>
            </div>
          </div>
          <div className="crossfit-slide">
            <div className="crossfit-slider-effect effect-1">
              <div data-hover-only="true" className="scene">
                <span
                  className="scene-item"
                  data-depth="0.2"
                  style={{ backgroundImage: 'url(/assets/img/effect-1.svg)' }}
                ></span>
              </div>
            </div>
            <div className="crossfit-slider-effect effect-2">
              <div data-hover-only="true" className="scene">
                <span
                  className="scene-item"
                  data-depth="0.4"
                  style={{ backgroundImage: 'url(/assets/img/effect-2.svg)' }}
                ></span>
              </div>
            </div>
            <div
              className="crossfit-slide-bg"
              style={{ backgroundImage: 'url(/assets/img/slide-2.jpg)' }}
            ></div>
            <div className="container">
              <div className="crossfit-slide-cover">
                <h2 className="title">
                  push <span>yourself</span>
                </h2>
                <p>
                  Maecenas consequat ex id lobortis venenatis. Mauris id erat
                  enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis
                  dapibus mi. Nunc venenatis sollicitudin nisl vel auctor.
                </p>
              </div>
            </div>
          </div>
          <div className="crossfit-slide">
            <div className="crossfit-slider-effect effect-1">
              <div data-hover-only="true" className="scene">
                <span
                  className="scene-item"
                  data-depth="0.2"
                  style={{ backgroundImage: 'url(/assets/img/effect-1.svg)' }}
                ></span>
              </div>
            </div>
            <div className="crossfit-slider-effect effect-2">
              <div data-hover-only="true" className="scene">
                <span
                  className="scene-item"
                  data-depth="0.4"
                  style={{ backgroundImage: 'url(/assets/img/effect-2.svg)' }}
                ></span>
              </div>
            </div>
            <div
              className="crossfit-slide-bg"
              style={{ backgroundImage: 'url(/assets/img/slide-3.jpg)' }}
            ></div>
            <div className="container">
              <div className="crossfit-slide-cover">
                <h2 className="title">
                  push <span>yourself</span>
                </h2>
                <p>
                  Maecenas consequat ex id lobortis venenatis. Mauris id erat
                  enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis
                  dapibus mi. Nunc venenatis sollicitudin nisl vel auctor.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="slider-navigation">
          <div className="container">
            <div className="slider-navigation-cover"></div>
          </div>
        </div>
      </section>

      {/* Crossfit Services Section */}
      <section className="s-crossfit">
        <div className="container">
          <img
            src="/assets/img/placeholder-all.png"
            data-src="/assets/img/group-circle-2.svg"
            alt="img"
            className="crossfit-icon-1 rx-lazy"
          />
          <img
            src="/assets/img/placeholder-all.png"
            data-src="/assets/img/line-red-1.svg"
            alt="img"
            className="crossfit-icon-2 rx-lazy"
          />
          <img
            src="/assets/img/placeholder-all.png"
            data-src="/assets/img/tringle-about-top.svg"
            alt="img"
            className="crossfit-icon-3 rx-lazy"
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
                <img
                  className="rx-lazy"
                  src="/assets/img/placeholder-all.png"
                  data-src="/assets/img/serv-1.svg"
                  alt="img"
                />
                <h3>body bulding</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit
                  voluptatem accusantium doloremque laudantium, totam rem
                  aperiam.
                </p>
                <Link className="btn" href="/program">
                  view Schedule
                </Link>
              </div>
            </div>
            <div className="col-md-4 crossfit-col">
              <div className="crossfit-item">
                <img
                  className="rx-lazy"
                  src="/assets/img/placeholder-all.png"
                  data-src="/assets/img/serv-2.svg"
                  alt="img"
                />
                <h3>group workouts</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit
                  voluptatem accusantium doloremque laudantium, totam rem
                  aperiam.
                </p>
                <Link className="btn" href="/program">
                  view Schedule
                </Link>
              </div>
            </div>
            <div className="col-md-4 crossfit-col">
              <div className="crossfit-item">
                <img
                  className="rx-lazy"
                  src="/assets/img/placeholder-all.png"
                  data-src="/assets/img/serv-3.svg"
                  alt="img"
                />
                <h3>boxing</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit
                  voluptatem accusantium doloremque laudantium, totam rem
                  aperiam.
                </p>
                <Link className="btn" href="/program">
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
                    <Link href="/program" className="btn">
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
                    <Link href="/program" className="btn">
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
                    <Link href="/program" className="btn">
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
                    <Link href="/program" className="btn">
                      More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
            <div className="col-md-6 out-trainer-col">
              <div className="out-trainer-item">
                <Link href="/trainer" className="out-trainer-img">
                  <img
                    className="rx-lazy"
                    src="/assets/img/placeholder-all.png"
                    data-src="/assets/img/trainer-1.jpg"
                    alt="img"
                  />
                </Link>
                <div className="out-trainer-info">
                  <h3>
                    <Link href="/trainer">Sam piters</Link>
                  </h3>
                  <div className="prof">Weightlifting</div>
                  <p>
                    Maecenas consequat ex id lobortis venenatis. Mauris id erat
                    enim. Morbi dolor dolor, auctor tincidunt lorem ut,
                    venenatis dapibus miq.
                  </p>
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
            <div className="col-md-6 out-trainer-col">
              <div className="out-trainer-item">
                <Link href="/trainer" className="out-trainer-img">
                  <img
                    className="rx-lazy"
                    src="/assets/img/placeholder-all.png"
                    data-src="/assets/img/trainer-2.jpg"
                    alt="img"
                  />
                </Link>
                <div className="out-trainer-info">
                  <h3>
                    <Link href="/trainer">kim piters</Link>
                  </h3>
                  <div className="prof">Weightlifting</div>
                  <p>
                    Maecenas consequat ex id lobortis venenatis. Mauris id erat
                    enim. Morbi dolor dolor, auctor tincidunt lorem ut,
                    venenatis dapibus miq.
                  </p>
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
          </div>
        </div>
      </section>

      {/* Club Cards / Pricing Section */}
      <section className="s-club-cards">
        <div className="container">
          <h2 className="title-decor">
            Club <span>Cards</span>
          </h2>
          <p className="slogan">
            Maecenas consequat ex id lobortis venenatis. Mauris id erat enim.
            Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.
          </p>
          <div className="row">
            <div className="col-md-4 club-card-col">
              <div
                className="club-card-item"
                style={{ backgroundImage: 'url(/assets/img/bg-price-1.svg)' }}
              >
                <div className="price-cover">
                  <div className="price">40</div>
                  <div className="date">
                    <span>99</span>3 months
                  </div>
                </div>
                <ul className="list">
                  <li>Maecenas consequat</li>
                  <li>ex id lobortis venenatis</li>
                  <li>Mauris id erat enim</li>
                  <li className="item-excluded">Morbi dolor dolortin</li>
                  <li className="item-excluded">lorem ut, venenatis dapibus mi</li>
                </ul>
                <Link href="/program" className="btn">
                  order now
                </Link>
              </div>
            </div>
            <div className="col-md-4 club-card-col">
              <div
                className="club-card-item"
                style={{ backgroundImage: 'url(/assets/img/bg-price-2.svg)' }}
              >
                <div className="price-cover">
                  <div className="price">70</div>
                  <div className="date">
                    <span>99</span>6 months
                  </div>
                </div>
                <ul className="list">
                  <li>Maecenas consequat</li>
                  <li>ex id lobortis venenatis</li>
                  <li>Mauris id erat enim</li>
                  <li>Morbi dolor dolortin</li>
                  <li className="item-excluded">lorem ut, venenatis dapibus mi</li>
                </ul>
                <Link href="/program" className="btn">
                  order now
                </Link>
              </div>
            </div>
            <div className="col-md-4 club-card-col">
              <div
                className="club-card-item"
                style={{ backgroundImage: 'url(/assets/img/bg-price-3.svg)' }}
              >
                <div className="price-cover">
                  <div className="price">99</div>
                  <div className="date">
                    <span>99</span>12 months
                  </div>
                </div>
                <ul className="list">
                  <li>Maecenas consequat</li>
                  <li>ex id lobortis venenatis</li>
                  <li>Mauris id erat enim</li>
                  <li>Morbi dolor dolortin</li>
                  <li>lorem ut, venenatis dapibus mi</li>
                </ul>
                <Link href="/program" className="btn">
                  order now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
