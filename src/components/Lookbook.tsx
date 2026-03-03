import { useEffect, useRef, useState } from 'react';

export default function Lookbook() {
  const [titleVisible, setTitleVisible] = useState(false);
  const [leftImageVisible, setLeftImageVisible] = useState(false);
  const [rightImageVisible, setRightImageVisible] = useState(false);
  const [leftHovered, setLeftHovered] = useState(false);
  const [rightHovered, setRightHovered] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const titleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTitleVisible(true);
            titleObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const leftObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setLeftImageVisible(true);
            leftObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const rightObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRightImageVisible(true);
            rightObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (titleRef.current) {
      titleObserver.observe(titleRef.current);
    }
    if (leftImageRef.current) {
      leftObserver.observe(leftImageRef.current);
    }
    if (rightImageRef.current) {
      rightObserver.observe(rightImageRef.current);
    }

    return () => {
      titleObserver.disconnect();
      leftObserver.disconnect();
      rightObserver.disconnect();
    };
  }, []);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-[6%]" style={{ backgroundColor: '#1A1A1A' }}>
      <h2
        ref={titleRef}
        className="text-white font-bold uppercase tracking-tight mb-8 sm:mb-16 opacity-0 animate-section-fade"
        style={{
          fontSize: 'clamp(2rem, 8vw, 5rem)',
          fontFamily: 'Impact, "Anton", "Bebas Neue", "Arial Black", sans-serif',
          letterSpacing: '-0.01em',
          animationPlayState: titleVisible ? 'running' : 'paused',
        }}
      >
        LOOKBOOK
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
        <div
          ref={leftImageRef}
          className="h-[400px] sm:h-[500px] lg:h-[650px] overflow-hidden opacity-0 animate-image-fade cursor-pointer"
          style={{
            backgroundColor: '#E6E6E6',
            animationDelay: '0s',
            animationPlayState: leftImageVisible ? 'running' : 'paused',
          }}
          onMouseEnter={() => setLeftHovered(true)}
          onMouseLeave={() => setLeftHovered(false)}
        >
          <img
            src="/download_(9).jpg"
            alt="Lookbook"
            className="w-full h-full object-cover transition-smooth"
            style={{
              transform: leftHovered ? 'scale(1.02)' : 'scale(1)',
              filter: leftHovered ? 'brightness(1.05)' : 'brightness(1)',
            }}
          />
        </div>
        <div
          ref={rightImageRef}
          className="h-[400px] sm:h-[500px] lg:h-[650px] overflow-hidden opacity-0 animate-image-fade cursor-pointer"
          style={{
            backgroundColor: '#E6E6E6',
            animationDelay: '0.07s',
            animationPlayState: rightImageVisible ? 'running' : 'paused',
          }}
          onMouseEnter={() => setRightHovered(true)}
          onMouseLeave={() => setRightHovered(false)}
        >
          <img
            src="/download_11_copy.jpg"
            alt="Lookbook"
            className="w-full h-full object-cover transition-smooth"
            style={{
              transform: rightHovered ? 'scale(1.02)' : 'scale(1)',
              filter: rightHovered ? 'brightness(1.05)' : 'brightness(1)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
