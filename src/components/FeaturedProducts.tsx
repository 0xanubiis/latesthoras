import { useEffect, useRef, useState } from 'react';
import { products } from '../data/products';
import type { Product } from '../types/product';

interface FeaturedProductCardProps {
  product: Product;
  index: number;
  isVisible: boolean;
  onSelect: () => void;
}

function FeaturedProductCard({ product, index, isVisible, onSelect }: FeaturedProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      className="flex-shrink-0 opacity-0 cursor-pointer card-hover-container"
      style={{
        width: 'clamp(140px, 30vw, 280px)',
        animation: isVisible ? `fadeUpProduct 0.5s cubic-bezier(0.25, 0.1, 0.25, 1) forwards` : 'none',
        animationDelay: `${index * 0.06}s`,
      }}
      onClick={onSelect}
    >
      <div className="aspect-[3/4] overflow-hidden mb-2 sm:mb-3 lg:mb-4" style={{ backgroundColor: '#E6E6E6' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover card-hover-image"
        />
      </div>

      <div className="flex items-center justify-between gap-1 sm:gap-2">
        <h3 className="text-white text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.08em] sm:tracking-[0.1em] uppercase font-medium">
          {product.name}
        </h3>
        <p className="text-white text-[9px] sm:text-[10px] md:text-[11px] tracking-wider flex-shrink-0">
          ${product.price}
        </p>
      </div>
    </div>
  );
}

interface Props {
  onSelectProduct: (id: number) => void;
}

export default function FeaturedProducts({ onSelectProduct }: Props) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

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

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setHasMoved(false);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setTimeout(() => setHasMoved(false), 50);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;

    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;

    if (Math.abs(walk) > 5) {
      setHasMoved(true);
    }

    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      setIsDragging(false);
      setTimeout(() => setHasMoved(false), 50);
    };

    if (isDragging) {
      document.addEventListener('mouseup', handleGlobalMouseUp);
      return () => {
        document.removeEventListener('mouseup', handleGlobalMouseUp);
      };
    }
  }, [isDragging]);

  const allProducts = [...products, ...products, ...products];

  return (
    <section ref={containerRef} className="py-12 sm:py-16 lg:py-24 px-3 sm:px-4 md:px-[6%]" style={{ backgroundColor: '#1A1A1A' }}>
      <div className="mb-6 sm:mb-8 lg:mb-12 opacity-0" style={{ animation: isVisible ? 'fadeUpAbout 0.7s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' : 'none' }}>
        <h2
          ref={titleRef}
          className="text-white font-bold uppercase tracking-tight"
          style={{
            fontSize: 'clamp(1.5rem, 6vw, 5rem)',
            fontFamily: 'Impact, "Anton", "Bebas Neue", "Arial Black", sans-serif',
            letterSpacing: '-0.01em',
          }}
        >
          FEATURED PRODUCTS
        </h2>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex gap-3 sm:gap-4 md:gap-6 lg:gap-8 overflow-x-auto pb-3 sm:pb-4 no-scrollbar"
        style={{
          scrollBehavior: isDragging ? 'auto' : 'smooth',
          userSelect: isDragging ? 'none' : 'auto',
          cursor: isDragging ? 'grabbing' : 'grab',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {allProducts.map((product, index) => (
          <div
            key={`${product.id}-${index}`}
            onClick={(e) => {
              if (!hasMoved) {
                onSelectProduct(product.id);
              }
            }}
          >
            <FeaturedProductCard
              product={product}
              index={index}
              isVisible={isVisible}
              onSelect={() => {}}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
