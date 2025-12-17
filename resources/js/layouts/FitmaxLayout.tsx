import { Link } from '@inertiajs/react';
import { PropsWithChildren, useEffect } from 'react';

interface HeaderProps {
  logo?: string;
}

const Header = ({ logo = '/assets/img/logo.svg' }: HeaderProps) => {
  useEffect(() => {
    // Mobile menu toggle
    const navBtn = document.querySelector('.nav-btn');
    const navMenu = document.querySelector('.nav-menu');

    const toggleMenu = () => {
      navBtn?.classList.toggle('active');
      navMenu?.classList.toggle('active');
    };

    navBtn?.addEventListener('click', toggleMenu);

    return () => {
      navBtn?.removeEventListener('click', toggleMenu);
    };
  }, []);

  return (
    <header className="header">
      <a href="#" className="nav-btn">
        <span></span>
        <span></span>
        <span></span>
      </a>
      <div className="top-panel">
        <div className="container">
          <div className="header-left">
            <ul className="header-cont">
              <li>
                <i className="fa fa-phone" aria-hidden="true"></i>
                <a href="tel:18004886040">1-800-488-6040</a>
              </li>
              <li>
                <i className="fa fa-clock-o" aria-hidden="true"></i>
                Mon - Fri: 8:00AM - 7:00PM | Sat - Sun: Closed
              </li>
            </ul>
          </div>
          <div className="header-right">
            <form className="search-form">
              <input
                type="search"
                className="search-form__field"
                placeholder="Search"
                name="s"
              />
              <button type="submit" className="search-form__submit">
                <i className="fa fa-search" aria-hidden="true"></i>
              </button>
            </form>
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
              <li>
                <Link href="/login">
                    <i className='fa fa-user' aria-hidden="true" aria-label='Login'></i>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="header-menu">
        <div className="container">
          <div className="header-logo">
            <Link href="/" className="logo">
              <img src={logo} alt="logo" />
            </Link>
          </div>
          <nav className="nav-menu">
            <ul className="nav-list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/program">Program</Link>
              </li>
              <li>
                <Link href="/trainer">Trainer</Link>
              </li>
              <li>
                <Link href="/blog">News</Link>
              </li>
              <li>
                <Link href="/contacts">Contacts</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-sm-6 col-lg-3 footer-item-logo">
            <Link href="/" className="logo-footer">
              <img src="/assets/img/footer-logo2.svg" alt="logo" />
            </Link>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do</p>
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
          <div className="col-sm-6 col-lg-3 footer-item footer-item-list">
            <h3>Links</h3>
            <ul className="footer-link">
              <li>
                <a href="#">Sed ut perspiciatis unde</a>
              </li>
              <li>
                <a href="#">Omnis iste natus error sit</a>
              </li>
              <li>
                <a href="#">Voluptatem accusantium</a>
              </li>
              <li>
                <a href="#">Doloremque laudantium</a>
              </li>
            </ul>
          </div>
          <div className="col-sm-6 col-lg-3 footer-item">
            <h3>Contact us</h3>
            <ul className="footer-cont">
              <li>
                <i className="fa fa-phone" aria-hidden="true"></i>
                <a href="tel:18004886040">1-800-488-6040</a>
              </li>
              <li>
                <i className="fa fa-envelope" aria-hidden="true"></i>
                <a href="mailto:crossFit@gmail.com">CrossFit@gmail.com</a>
              </li>
              <li>
                <i className="fa fa-map-marker" aria-hidden="true"></i>
                <Link href="/contacts">London,Street 225r.21</Link>
              </li>
            </ul>
          </div>
          <div className="col-sm-6 col-lg-3 footer-item">
            <h3>Blog</h3>
            <ul className="footer-blog">
              <li>
                <Link href="/blog" className="img-cover">
                  <img src="/assets/img/footer-icon-1.jpg" alt="img" />
                </Link>
                <div className="footer-blog-info">
                  <div className="name">
                    <Link href="/blog">Sed ut perspiciatis</Link>
                  </div>
                  <p>Omnis iste natus error sit voluptatem…</p>
                </div>
              </li>
              <li>
                <Link href="/blog" className="img-cover">
                  <img src="/assets/img/footer-icon-2.jpg" alt="img" />
                </Link>
                <div className="footer-blog-info">
                  <div className="name">
                    <Link href="/blog">Sed ut perspiciatis</Link>
                  </div>
                  <p>Omnis iste natus error sit voluptatem…</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="copyright">
            <a href="#" target="_blank">
              Rovadex
            </a>{' '}
            © 2019. Fitmax. All Rights Reserved.
          </div>
          <ul className="footer-menu">
            <li className="active">
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
            <li>
              <Link href="/blog">News</Link>
            </li>
            <li>
              <Link href="/contacts">Contacts</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

const ToTop = () => {
  useEffect(() => {
    const toTopBtn = document.querySelector('.to-top');

    const handleScroll = () => {
      if (window.pageYOffset > 300) {
        toTopBtn?.classList.add('active');
      } else {
        toTopBtn?.classList.remove('active');
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <a className="to-top" href="#home" onClick={scrollToTop}>
      <i className="fa fa-chevron-up" aria-hidden="true"></i>
    </a>
  );
};

export default function FitmaxLayout({ children }: PropsWithChildren) {
  useEffect(() => {
    // Load template CSS
    const links = [
      '/assets/css/slick.min.css',
      '/assets/css/bootstrap-grid.css',
      '/assets/css/font-awesome.min.css',
      '/assets/css/style.css',
    ];

    const linkElements: HTMLLinkElement[] = [];

    links.forEach((href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.setAttribute('data-fitmax-layout', 'true');
      document.head.appendChild(link);
      linkElements.push(link);
    });

    // Load template JS
    const scripts = [
      '/assets/js/jquery-2.2.4.min.js',
      '/assets/js/slick.min.js',
      '/assets/js/rx-lazy.js',
      '/assets/js/parallax.min.js',
      '/assets/js/scripts.js',
    ];

    const scriptElements: HTMLScriptElement[] = [];

    const loadScripts = async () => {
      for (const src of scripts) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = src;
          script.setAttribute('data-fitmax-layout', 'true');
          script.onload = resolve;
          script.onerror = reject;
          document.body.appendChild(script);
          scriptElements.push(script);
        });
      }
    };

    loadScripts();

    return () => {
      // Cleanup CSS links
      linkElements.forEach((link) => link.remove());

      // Cleanup scripts
      scriptElements.forEach((script) => script.remove());
    };
  }, []);

  return (
    <div id="home" className="fitmax-template">
      <Header />
      <main>{children}</main>
      <Footer />
      <ToTop />
    </div>
  );
}
