import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface Props {
  onLogoClick?: () => void;
  onCartClick?: () => void;
  onShopClick?: () => void;
  onDropsClick?: () => void;
  onAboutClick?: () => void;
}

export default function Navbar({ onLogoClick, onCartClick, onShopClick, onDropsClick, onAboutClick }: Props) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (callback?: () => void) => {
    setMobileMenuOpen(false);
    callback?.();
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-20 px-3 sm:px-4 md:px-[6%]">
          <button
            onClick={onLogoClick}
            className="text-white uppercase font-bold transition-button hover:opacity-70 active:scale-95 z-50"
            style={{
              fontSize: 'clamp(11px, 3vw, 15px)',
              letterSpacing: '0.15em',
              fontWeight: 700,
            }}
          >
            HORAS
          </button>

          <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center gap-4 lg:gap-8 xl:gap-10">
            {[
              { label: 'SHOP', onClick: onShopClick },
              { label: 'DROPS', onClick: onDropsClick },
              { label: 'ABOUT', onClick: onAboutClick },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.onClick}
                className="text-white uppercase hover:opacity-60 transition-hover relative group"
                style={{
                  fontSize: 'clamp(9px, 2vw, 12px)',
                  letterSpacing: '0.12em',
                  fontWeight: 500,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {item.label}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-6">
            <button
              className="text-white transition-button active:scale-95 p-1.5 sm:p-1"
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = 'brightness(1.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = 'brightness(1)';
              }}
            >
              <Search size={16} strokeWidth={1.5} />
            </button>
            <button
              onClick={onCartClick}
              className="text-white transition-button active:scale-95 p-1.5 sm:p-1"
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = 'brightness(1.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = 'brightness(1)';
              }}
            >
              <ShoppingBag size={16} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white md:hidden transition-button active:scale-95 p-1.5 sm:p-1"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {mobileMenuOpen && (
        <div
          className="fixed top-14 sm:top-16 left-0 right-0 z-40 md:hidden animate-sidebar-slide"
          style={{ backgroundColor: '#1A1A1A', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
        >
          <div className="flex flex-col px-3 sm:px-4 py-3 sm:py-4">
            {[
              { label: 'SHOP', onClick: onShopClick },
              { label: 'DROPS', onClick: onDropsClick },
              { label: 'ABOUT', onClick: onAboutClick },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.onClick)}
                className="text-white uppercase py-3 sm:py-4 text-left border-b transition-opacity hover:opacity-60"
                style={{
                  fontSize: 'clamp(12px, 3vw, 14px)',
                  letterSpacing: '0.1em',
                  fontWeight: 500,
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  cursor: 'pointer',
                  padding: '12px 0',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
