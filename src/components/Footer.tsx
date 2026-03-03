import { useEffect, useRef, useState } from 'react';

interface FooterProps {
  onAdminClick?: () => void;
}

export default function Footer({ onAdminClick }: FooterProps) {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer style={{ backgroundColor: '#1A1A1A' }}>
      <div ref={footerRef} className="px-3 sm:px-4 md:px-[6%] py-8 sm:py-12 lg:py-20">
        <div
          className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-0 mb-8 lg:mb-20 opacity-0 animate-footer-fade"
          style={{
            animationPlayState: isVisible ? 'running' : 'paused',
          }}
        >
          <div className="w-full lg:w-auto">
            <h2
              className="text-white uppercase leading-tight"
              style={{
                fontSize: 'clamp(16px, 3vw, 22px)',
                fontWeight: 700,
                letterSpacing: '0.12em',
                marginBottom: '8px',
              }}
            >
              GET IN TOUCH
              <br />
              WITH HORAS
            </h2>
            <p
              style={{
                fontSize: 'clamp(9px, 1.5vw, 10px)',
                letterSpacing: '0.08em',
                color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.6,
              }}
            >
              Customized style for fashion lovers.
              <br />
              Discover our newest collections.
            </p>
          </div>

          <h2
            className="text-white uppercase leading-tight w-full lg:w-auto text-center lg:text-right"
            style={{
              fontSize: 'clamp(1.5rem, 6vw, 4rem)',
              fontWeight: 700,
              letterSpacing: '-0.01em',
              lineHeight: 1.1,
            }}
          >
            CREATE YOUR
            <br />
            OWN UNIQUE
            <br />
            LOOK
          </h2>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 xl:gap-16 pt-6 sm:pt-8 lg:pt-12 opacity-0 animate-footer-fade"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            animationDelay: '0.05s',
            animationPlayState: isVisible ? 'running' : 'paused',
          }}
        >
          <div className="text-center sm:text-left">
            <h3
              className="text-white uppercase font-bold mb-3 sm:mb-4"
              style={{
                fontSize: 'clamp(11px, 2vw, 13px)',
                letterSpacing: '0.12em',
                fontWeight: 700,
              }}
            >
              HORAS
            </h3>
            <p
              className="text-white"
              style={{
                fontSize: 'clamp(10px, 1.5vw, 11px)',
                lineHeight: 1.6,
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              © 2026 HORAS. All rights reserved.
            </p>
          </div>

          <div className="text-center sm:text-left">
            <h4
              className="text-white uppercase mb-3 sm:mb-4"
              style={{
                fontSize: 'clamp(9px, 1.5vw, 10px)',
                letterSpacing: '0.1em',
                fontWeight: 600,
              }}
            >
              NAVIGATION
            </h4>
            <div className="flex flex-col gap-2 sm:gap-3">
              {['SHOP', 'DROPS', 'ABOUT'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white uppercase transition-button"
                  style={{
                    fontSize: 'clamp(9px, 1.5vw, 10px)',
                    letterSpacing: '0.08em',
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.5)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,1)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="text-center sm:text-left">
            <h4
              className="text-white uppercase mb-3 sm:mb-4"
              style={{
                fontSize: 'clamp(9px, 1.5vw, 10px)',
                letterSpacing: '0.1em',
                fontWeight: 600,
              }}
            >
              INFO
            </h4>
            <div className="flex flex-col gap-2 sm:gap-3">
              {['HELP CENTER', 'SHIPPING & PAYMENTS', 'CONTACT'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white uppercase transition-button"
                  style={{
                    fontSize: 'clamp(9px, 1.5vw, 10px)',
                    letterSpacing: '0.08em',
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.5)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,1)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {item}
                </a>
              ))}
              <button
                onClick={onAdminClick}
                className="text-white uppercase transition-button text-left active:scale-[0.96] mx-auto sm:mx-0"
                style={{
                  fontSize: 'clamp(9px, 1.5vw, 10px)',
                  letterSpacing: '0.08em',
                  fontWeight: 400,
                  color: 'rgba(255,255,255,0.5)',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'rgba(255,255,255,1)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                ADMIN
              </button>
            </div>
          </div>

          <div className="text-center sm:text-left">
            <div>
              <input
                type="email"
                placeholder="EMAIL"
                className="w-full text-white uppercase footer-email-input"
                style={{
                  fontSize: 'clamp(9px, 1.5vw, 10px)',
                  letterSpacing: '0.08em',
                  fontWeight: 400,
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.3)',
                  paddingBottom: '6px',
                  outline: 'none',
                  color: '#FFFFFF',
                }}
                onFocus={(e) => {
                  e.target.style.borderBottom = '1px solid rgba(255,255,255,0.5)';
                }}
                onBlur={(e) => {
                  e.target.style.borderBottom = '1px solid rgba(255,255,255,0.3)';
                }}
              />
              <style>{`
                input::placeholder {
                  color: rgba(255,255,255,0.3);
                }
                .footer-email-input:focus {
                  box-shadow: none !important;
                }
              `}</style>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center sm:justify-between pt-4 sm:pt-6 lg:pt-8 gap-3 sm:gap-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '12px' }}
        >
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 sm:gap-3 lg:gap-6">
            {['Vodapone Cash', 'InstaPay'].map((method) => (
              <div
                key={method}
                className="text-white"
                style={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: 'clamp(8px, 1.5vw, 9px)',
                  letterSpacing: '0.08em',
                  fontWeight: 400,
                }}
              >
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
