import { useEffect, useRef, useState } from 'react';

interface AboutPageProps {
  onExploreClick: () => void;
}

export default function AboutPage({ onExploreClick }: AboutPageProps) {
  const [section1Visible, setSection1Visible] = useState(false);
  const [section2Visible, setSection2Visible] = useState(false);
  const [section3Visible, setSection3Visible] = useState(false);
  const [section4Visible, setSection4Visible] = useState(false);
  const [section5Visible, setSection5Visible] = useState(false);

  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);
  const section5Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const createObserver = (
      ref: React.RefObject<HTMLDivElement>,
      setVisible: (visible: boolean) => void
    ) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisible(true);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return observer;
    };

    observers.push(createObserver(section1Ref, setSection1Visible));
    observers.push(createObserver(section2Ref, setSection2Visible));
    observers.push(createObserver(section3Ref, setSection3Visible));
    observers.push(createObserver(section4Ref, setSection4Visible));
    observers.push(createObserver(section5Ref, setSection5Visible));

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <div style={{ backgroundColor: '#1A1A1A', minHeight: '100vh' }}>
      <div className="pt-[80px] sm:pt-[100px] md:pt-[120px] pb-16 sm:pb-20 md:pb-32 px-3 sm:px-4 md:px-[6%]">
        <div className="max-w-[600px] sm:max-w-[700px]">
          <section
            ref={section1Ref}
            className="mb-16 opacity-0"
            style={{
              animation: section1Visible ? 'fadeUpAbout 0.5s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' : 'none',
            }}
          >
            <h1
              className="text-white uppercase mb-3 sm:mb-4"
              style={{
                fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                fontWeight: 700,
                letterSpacing: '-0.01em',
                lineHeight: 1.1,
              }}
            >
              ABOUT
            </h1>
            <p
              className="text-white"
              style={{
                fontSize: 'clamp(11px, 2vw, 13px)',
                letterSpacing: '0.05em',
                opacity: 0.6,
                fontWeight: 300,
              }}
            >
              A study in form and time.
            </p>
          </section>

          <section
            ref={section2Ref}
            className="mb-12 opacity-0"
            style={{
              animation: section2Visible ? 'fadeUpAbout 0.5s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' : 'none',
              animationDelay: '0.1s',
            }}
          >
            <p
              className="text-white mb-5"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              HORAS was created with intention.
            </p>
            <p
              className="text-white mb-5"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              In a culture built on speed and noise, we chose clarity and restraint. Our focus is not on trends, but on permanence. Every piece is designed to exist beyond seasons.
            </p>
            <p
              className="text-white mb-5"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              We believe presence does not require excess. It requires precision.
            </p>
            <p
              className="text-white"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              Our collections are built slowly, refined carefully, and released deliberately.
            </p>
          </section>

          <section
            ref={section3Ref}
            className="mb-12 opacity-0"
            style={{
              animation: section3Visible ? 'fadeUpAbout 0.5s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' : 'none',
              animationDelay: '0.15s',
            }}
          >
            <h2
              className="text-white uppercase mb-4"
              style={{
                fontSize: '15px',
                fontWeight: 600,
                letterSpacing: '0.1em',
              }}
            >
              MATERIALS
            </h2>
            <p
              className="text-white mb-4"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              We select materials based on structure, durability, and long-term wear.
            </p>
            <p
              className="text-white mb-4"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              Texture matters. Weight matters. Construction matters. Every fabric is chosen not only for how it looks, but for how it ages.
            </p>
            <p
              className="text-white"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              We prioritize quality over quantity and permanence over novelty.
            </p>
          </section>

          <section
            ref={section4Ref}
            className="mb-12 opacity-0"
            style={{
              animation: section4Visible ? 'fadeUpAbout 0.5s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' : 'none',
              animationDelay: '0.2s',
            }}
          >
            <h2
              className="text-white uppercase mb-4"
              style={{
                fontSize: '15px',
                fontWeight: 600,
                letterSpacing: '0.1em',
              }}
            >
              DESIGN
            </h2>
            <p
              className="text-white mb-4"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              Our approach to design is controlled and intentional.
            </p>
            <p
              className="text-white mb-4"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              We work with a restrained palette and clean silhouettes. Form is considered before detail. Nothing is added without purpose.
            </p>
            <p
              className="text-white"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              We remove until only what matters remains.
            </p>
          </section>

          <section
            ref={section5Ref}
            className="mb-12 opacity-0"
            style={{
              animation: section5Visible ? 'fadeUpAbout 0.5s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' : 'none',
              animationDelay: '0.25s',
            }}
          >
            <h2
              className="text-white uppercase mb-4"
              style={{
                fontSize: '15px',
                fontWeight: 600,
                letterSpacing: '0.1em',
              }}
            >
              THE TEAM
            </h2>
            <p
              className="text-white mb-4"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              HORAS is built by a small, focused team.
            </p>
            <p
              className="text-white mb-4"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              Designers, developers, and makers aligned in direction. Every decision is collaborative. Every release is refined through iteration.
            </p>
            <p
              className="text-white mb-10"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              We value clarity, discipline, and consistency.
            </p>

            <p
              className="text-white mb-5"
              style={{
                fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                lineHeight: 1.8,
                letterSpacing: '0.01em',
                opacity: 0.85,
                fontWeight: 300,
              }}
            >
              This is HORAS.
            </p>

            <button
              onClick={onExploreClick}
              className="text-white uppercase relative group"
              style={{
                fontSize: '11px',
                letterSpacing: '0.25em',
                fontWeight: 400,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Explore Collection
              <span
                className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"
              />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
