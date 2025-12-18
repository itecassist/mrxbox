'use client';

import { useEffect } from 'react';

export default function CrossfitSlider() {
  useEffect(() => {
    // Wait for jQuery and Slick to be loaded
    const initSlider = () => {
      if (typeof window !== 'undefined' && (window as any).$ && (window as any).$.fn.slick) {
        const $ = (window as any).$;
        
        // Destroy existing slider if it exists
        if ($('.crossfit-slider').hasClass('slick-initialized')) {
          $('.crossfit-slider').slick('unslick');
        }

        // Initialize slider
        setTimeout(() => {
          if ($('.crossfit-slider')[0]) {
            $('.crossfit-slider').slick({
              infinite: true,
              slidesToShow: 1,
              slidesToScroll: 1,
              dots: true,
              arrows: true,
              speed: 800,
              fade: true,
              pauseOnHover: false,
              cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
              touchThreshold: 100,
              nextArrow: '<span class="slick-arrow-next"><svg width="21" height="35" viewBox="0 0 21 35" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M19.321 15.7709C20.2315 16.6814 20.2316 18.1578 19.321 19.0683L4.48254 33.907C3.57198 34.8176 2.09566 34.8176 1.18508 33.907C0.27451 32.9964 0.2745 31.5201 1.18506 30.6095L14.3748 17.4196L1.18489 4.2299C0.274316 3.31934 0.274306 1.84302 1.18487 0.932447C2.09543 0.0218749 3.57175 0.0218652 4.48232 0.932426L19.321 15.7709Z" /></svg></span>',
              prevArrow: '<span class="slick-arrow-prev"><svg width="20" height="35" viewBox="0 0 20 35" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.682939 19.0686C-0.227635 18.158 -0.227644 16.6817 0.682916 15.7711L15.5214 0.932499C16.4319 0.0219266 17.9083 0.0219115 18.8188 0.932476C19.7294 1.84304 19.7294 3.31936 18.8188 4.22993L5.62911 17.4198L18.819 30.6096C19.7296 31.5201 19.7296 32.9965 18.819 33.907C17.9085 34.8176 16.4322 34.8176 15.5216 33.9071L0.682939 19.0686Z"/></svg></span>',
              appendArrows: $('.slider-navigation-cover'),
              appendDots: $('.slider-navigation-cover'),
              responsive: [
                {
                  breakpoint: 768,
                  settings: {
                    dots: false,
                    arrows: false,
                  }
                }
              ]
            });

            // Initialize parallax effects after slider is ready
            setTimeout(() => {
              if (typeof (window as any).Parallax !== 'undefined') {
                $('.scene').each(function() {
                  try {
                    const scene = (this as any);
                    new (window as any).Parallax(scene);
                  } catch (e) {
                    // Silently fail if parallax can't initialize
                  }
                });
              }
            }, 100);
          }
        }, 500);
      } else {
        // Retry if jQuery/Slick not loaded yet
        setTimeout(initSlider, 100);
      }
    };

    initSlider();

    return () => {
      // Cleanup
      if (typeof window !== 'undefined' && (window as any).$ && (window as any).$.fn.slick) {
        const $ = (window as any).$;
        if ($('.crossfit-slider').hasClass('slick-initialized')) {
          $('.crossfit-slider').slick('unslick');
        }
      }
    };
  }, []);

  return (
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
  );
}
