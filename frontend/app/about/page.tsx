import { Metadata } from 'next';
import Link from 'next/link';
import FitmaxLayout from '@/components/FitmaxLayout';

export const metadata: Metadata = {
  title: 'About - Mrxbox Fitness',
  description: 'Learn more about Mrxbox Fitness',
};

export default function About() {
  return (
    <FitmaxLayout>
      {/* Header Title / Breadcrumb */}
      <section
        className="s-header-title"
        style={{ backgroundImage: 'url(/assets/img/bg-1-min.png)' }}
      >
        <div className="container">
          <h1 className="title">About</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>About</li>
          </ul>
        </div>
      </section>

      {/* About Section */}
      <section className="s-about">
        <div className="container">
          <img
            className="about-effect-tringle"
            src="/assets/img/tringle-about-top.svg"
            alt="img"
          />
          <div className="row about-row">
            <div className="col-md-5 about-img-col">
              <div className="about-img-cover">
                <div className="about-img-1">
                  <img
                    className="about-img-effect-1"
                    src="/assets/img/square-yellow.svg"
                    alt="img"
                  />
                  <img
                    className="about-img-effect-2"
                    src="/assets/img/group-circle-2.svg"
                    alt="img"
                  />
                  <img src="/assets/img/about-top-1.jpg" alt="img" />
                </div>
                <div className="about-img-2">
                  <img src="/assets/img/about-top-2.jpg" alt="img" />
                </div>
              </div>
            </div>
            <div className="col-md-7 about-info-cover">
              <h2 className="title-decor">
                About <span>Company</span>
              </h2>
              <div className="text">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmmpor incididunt ut labore et dolore magna aliqua. Ut
                  enim ad minim veniam, quis nostrud. Lorem ipsum dolor sit
                  amet, consectetur adipiscing elit, sed do eiusmod tempor.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut <Link href="/contact">enim ad minim</Link> veniam, quis
                  nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                  commodo consequat. Duis aute irure dolor in reprehenderit in
                  voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
              </div>
              <ul className="about-cont">
                <li>
                  <i className="fa fa-phone" aria-hidden="true"></i>
                  <a href="tel:0648702456">064 870 2456</a>
                </li>
                <li>
                  <i className="fa fa-envelope" aria-hidden="true"></i>
                  <a href="mailto:info@mrxbox.co.za">info@mrxbox.co.za</a>
                </li>
              </ul>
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
      </section>

      {/* Stats Section */}
      <section className="s-about-bottom">
        <div className="container">
          <div className="row">
            <div className="col-6 col-sm-3">
              <div className="about-bottom-item">
                <div className="num">354</div>
                <div className="line"></div>
                <h5>Crossfit</h5>
              </div>
            </div>
            <div className="col-6 col-sm-3">
              <div className="about-bottom-item">
                <div className="num">235</div>
                <div className="line"></div>
                <h5>Trainer</h5>
              </div>
            </div>
            <div className="col-6 col-sm-3">
              <div className="about-bottom-item">
                <div className="num">548</div>
                <div className="line"></div>
                <h5>Club</h5>
              </div>
            </div>
            <div className="col-6 col-sm-3">
              <div className="about-bottom-item">
                <div className="num">864</div>
                <div className="line"></div>
                <h5>Competitions</h5>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
