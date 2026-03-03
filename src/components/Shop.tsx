import { useState, useEffect, useRef } from 'react';
import { products } from '../data/products';
import type { Product } from '../types/product';
import { X } from 'lucide-react';

interface ShopProps {
  onSelectProduct: (id: number) => void;
}

interface FilterState {
  category: string;
  size: string;
  price: string;
  color: string;
}

function CircularCheckbox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className="flex-shrink-0 transition-all"
      style={{
        width: '15px',
        height: '15px',
        borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.6)',
        backgroundColor: 'transparent',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.9)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)';
      }}
    >
      {checked && (
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            backgroundColor: '#FFFFFF',
            transition: 'all 0.2s ease',
          }}
        />
      )}
    </button>
  );
}

function ProductCard({ product, onSelect, index }: { product: Product; onSelect: () => void; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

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

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="cursor-pointer opacity-0 animate-card-stagger card-hover-container"
      onClick={onSelect}
      style={{
        animationDelay: `${index * 0.06}s`,
        animationPlayState: isVisible ? 'running' : 'paused',
      }}
    >
      <div className="aspect-[3/4] overflow-hidden mb-3 sm:mb-4" style={{ backgroundColor: '#E6E6E6' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover card-hover-image"
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-white text-[10px] sm:text-[11px] tracking-[0.08em] sm:tracking-[0.1em] uppercase font-medium">
          {product.name}
        </span>
        <span className="text-white text-[10px] sm:text-[11px] tracking-wider">
          ${product.price}
        </span>
      </div>
    </div>
  );
}

export default function Shop({ onSelectProduct }: ShopProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    size: 'All',
    price: 'All',
    color: 'All',
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setHeaderVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const setFilter = (group: keyof FilterState, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [group]: value,
    }));
  };

  const filteredProducts = products;

  const FilterContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className={isMobile ? 'p-6' : ''}>
      <p
        className="text-white uppercase mb-10"
        style={{
          fontSize: '10px',
          letterSpacing: '0.25em',
          opacity: 0.6,
        }}
      >
        FILTER
      </p>

      <div className="flex flex-col gap-12">
        <div>
          <p
            className="text-white uppercase mb-5"
            style={{
              fontSize: '11px',
              letterSpacing: '0.15em',
              fontWeight: 500,
            }}
          >
            CATEGORY
          </p>
          <div className="flex flex-col gap-4">
            {['All', 'Outerwear', 'Tops', 'Bottoms', 'Accessories'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter('category', cat)}
                className="flex items-center gap-3 group"
              >
                <CircularCheckbox
                  checked={filters.category === cat}
                  onChange={() => {}}
                />
                <span
                  className="text-white text-[11px] tracking-[0.08em] uppercase transition-opacity"
                  style={{
                    opacity: filters.category === cat ? 1 : 0.6,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '1';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = filters.category === cat ? '1' : '0.6';
                  }}
                >
                  {cat}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p
            className="text-white uppercase mb-5"
            style={{
              fontSize: '11px',
              letterSpacing: '0.15em',
              fontWeight: 500,
            }}
          >
            SIZE
          </p>
          <div className="flex flex-col gap-4">
            {['All', 'S', 'M', 'L', 'XL'].map((size) => (
              <button
                key={size}
                onClick={() => setFilter('size', size)}
                className="flex items-center gap-3 group"
              >
                <CircularCheckbox
                  checked={filters.size === size}
                  onChange={() => {}}
                />
                <span
                  className="text-white text-[11px] tracking-[0.08em] uppercase transition-opacity"
                  style={{
                    opacity: filters.size === size ? 1 : 0.6,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '1';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = filters.size === size ? '1' : '0.6';
                  }}
                >
                  {size}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p
            className="text-white uppercase mb-5"
            style={{
              fontSize: '11px',
              letterSpacing: '0.15em',
              fontWeight: 500,
            }}
          >
            PRICE
          </p>
          <div className="flex flex-col gap-4">
            {['All', 'Under $100', '$100–$300', '$300+'].map((price) => (
              <button
                key={price}
                onClick={() => setFilter('price', price)}
                className="flex items-center gap-3 group"
              >
                <CircularCheckbox
                  checked={filters.price === price}
                  onChange={() => {}}
                />
                <span
                  className="text-white text-[11px] tracking-[0.08em] uppercase transition-opacity"
                  style={{
                    opacity: filters.price === price ? 1 : 0.6,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '1';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = filters.price === price ? '1' : '0.6';
                  }}
                >
                  {price}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p
            className="text-white uppercase mb-5"
            style={{
              fontSize: '11px',
              letterSpacing: '0.15em',
              fontWeight: 500,
            }}
          >
            COLOR
          </p>
          <div className="flex flex-col gap-4">
            {['All', 'Black', 'White', 'Grey'].map((color) => (
              <button
                key={color}
                onClick={() => setFilter('color', color)}
                className="flex items-center gap-3 group"
              >
                <CircularCheckbox
                  checked={filters.color === color}
                  onChange={() => {}}
                />
                <span
                  className="text-white text-[11px] tracking-[0.08em] uppercase transition-opacity"
                  style={{
                    opacity: filters.color === color ? 1 : 0.6,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '1';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = filters.color === color ? '1' : '0.6';
                  }}
                >
                  {color}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ backgroundColor: '#1A1A1A', minHeight: '100vh' }}>
      <div className="pt-[80px] sm:pt-[100px] md:pt-[120px] pb-16 sm:pb-20 md:pb-32 px-3 sm:px-4 md:px-[6%]">
        <div
          ref={headerRef}
          className="mb-6 sm:mb-8 md:mb-16 opacity-0"
          style={{
            animation: headerVisible ? 'sectionFadeUp 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' : 'none',
          }}
        >
          <h1
            className="text-white uppercase"
            style={{
              fontSize: 'clamp(1.5rem, 5vw, 5rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              marginBottom: '6px',
            }}
          >
            SHOP
          </h1>
          <p
            className="text-white uppercase"
            style={{
              fontSize: 'clamp(8px, 1.5vw, 11px)',
              letterSpacing: '0.2em',
              opacity: 0.6,
            }}
          >
            Collection 01
          </p>
        </div>

        <button
          onClick={() => setMobileFilterOpen(true)}
          className="lg:hidden mb-4 sm:mb-6 text-white uppercase"
          style={{
            fontSize: '10px',
            letterSpacing: '0.15em',
            opacity: 0.6,
          }}
        >
          FILTER
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[25%_1px_1fr] gap-4 sm:gap-6 lg:gap-0">
          <div className="hidden lg:block lg:pr-12 xl:pr-16">
            <FilterContent />
          </div>

          <div
            className="hidden lg:block"
            style={{
              width: '1px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            }}
          />

          <div className="lg:pl-12 xl:pl-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onSelect={() => onSelectProduct(product.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {mobileFilterOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-40 animate-backdrop-fade"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div
            className="fixed top-0 left-0 bottom-0 w-[85%] sm:w-[80%] max-w-[300px] bg-[#1A1A1A] z-50 overflow-y-auto animate-sidebar-slide"
          >
            <div className="p-4 sm:p-6 flex justify-between items-center border-b border-white/10">
              <p className="text-white uppercase text-[10px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.2em]">FILTER</p>
              <button onClick={() => setMobileFilterOpen(false)} className="text-white">
                <X size={18} />
              </button>
            </div>
            <FilterContent isMobile />
          </div>
        </>
      )}
    </div>
  );
}
