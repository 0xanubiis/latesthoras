export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#1A1A1A' }}
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      <div
        className="absolute left-3 sm:left-4 md:left-[6%] text-white text-[8px] sm:text-[9px] md:text-[11px] tracking-[0.15em] sm:tracking-[0.25em] uppercase opacity-0 animate-hero-subheading"
        style={{ top: 'clamp(60px, 10vh, 120px)', animationDelay: '0.12s', animationFillMode: 'forwards' }}
      >
        FW26 / DROP 01
      </div>

      <div className="relative text-center px-3 sm:px-4 md:px-6">
        <h1 className="text-white uppercase font-black leading-[0.88] select-none">
          <div
            className="opacity-0 animate-hero-headline"
            style={{
              fontSize: 'clamp(2.5rem, 12vw, 12rem)',
              fontFamily: 'Impact, "Anton", "Bebas Neue", "Arial Black", sans-serif',
              letterSpacing: '-0.02em',
              animationFillMode: 'forwards',
            }}
          >
            THE BRAND
          </div>
          <div
            className="opacity-0 animate-hero-headline"
            style={{
              fontSize: 'clamp(2.5rem, 12vw, 12rem)',
              fontFamily: 'Impact, "Anton", "Bebas Neue", "Arial Black", sans-serif',
              letterSpacing: '-0.02em',
              animationDelay: '0.1s',
              animationFillMode: 'forwards',
            }}
          >
            OF PRESENCE
          </div>
        </h1>
      </div>

      <div
        className="absolute left-1/2 transform -translate-x-1/2 opacity-0 animate-hero-subheading"
        style={{ bottom: 'clamp(1.5rem, 6vh, 60px)', animationDelay: '0.24s', animationFillMode: 'forwards' }}
      >
        <button
          className="text-white text-[8px] sm:text-[9px] md:text-[11px] tracking-[0.25em] sm:tracking-[0.35em] uppercase font-light transition-button active:scale-[0.96] px-4 py-2"
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.filter = 'brightness(1.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.filter = 'brightness(1)';
          }}
        >
          ENTER
        </button>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 'clamp(80px, 15vh, 150px)',
          background: 'linear-gradient(to bottom, transparent, #1A1A1A)',
        }}
      />
    </section>
  );
}
