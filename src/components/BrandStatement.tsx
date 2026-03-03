import { useEffect, useRef, useState } from 'react';

export default function BrandStatement() {
  const [textVisible, setTextVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const textObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTextVisible(true);
            textObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setImageVisible(true);
            imageObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (textRef.current) {
      textObserver.observe(textRef.current);
    }
    if (imageRef.current) {
      imageObserver.observe(imageRef.current);
    }

    return () => {
      textObserver.disconnect();
      imageObserver.disconnect();
    };
  }, []);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-[6%]" style={{ backgroundColor: '#1A1A1A' }}>
      <div className="mb-8 sm:mb-12" ref={textRef}>
        <h2
          className="text-white uppercase font-black leading-[1.1] mb-8 sm:mb-16 opacity-0 animate-section-fade"
          style={{
            fontSize: 'clamp(1.75rem, 6vw, 5rem)',
            letterSpacing: '-0.01em',
            animationPlayState: textVisible ? 'running' : 'paused',
          }}
        >
          <span
            className="inline-block opacity-0 animate-card-stagger"
            style={{
              animationDelay: '0.1s',
              animationPlayState: textVisible ? 'running' : 'paused',
            }}
          >
            HORAS — DIRECTION OF
          </span>
          <br />
          <span
            className="inline-block opacity-0 animate-card-stagger"
            style={{
              animationDelay: '0.15s',
              animationPlayState: textVisible ? 'running' : 'paused',
            }}
          >
            MODERN STRUCTURE,
          </span>
          <br />
          <span
            className="inline-block opacity-0 animate-card-stagger"
            style={{
              animationDelay: '0.2s',
              animationPlayState: textVisible ? 'running' : 'paused',
            }}
          >
            DISCIPLINE, AND
          </span>
          <br />
          <span
            className="inline-block opacity-0 animate-card-stagger"
            style={{
              animationDelay: '0.25s',
              animationPlayState: textVisible ? 'running' : 'paused',
            }}
          >
            PRESENCE.
          </span>
        </h2>
      </div>

      <div
        ref={imageRef}
        className="w-full h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden opacity-0 animate-section-fade"
        style={{
          backgroundColor: '#E6E6E6',
          animationPlayState: imageVisible ? 'running' : 'paused',
          animationDelay: '0.1s',
        }}
      >
        <img
          src="/download..jpg"
          alt="HORAS Brand"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
