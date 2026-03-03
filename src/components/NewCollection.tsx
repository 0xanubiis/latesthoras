import { useState, useEffect, useRef } from 'react';
import { products } from '../data/products';
import type { Product } from '../types/product';

interface Props {
  onSelectProduct: (id: number) => void;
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
        animationDelay: `${index * 0.08}s`,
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
      <div className="flex items-center justify-between gap-2">
        <span className="text-white text-[10px] sm:text-[11px] tracking-[0.1em] uppercase font-medium">
          {product.name}
        </span>
        <span className="text-white text-[10px] sm:text-[11px] tracking-wider flex-shrink-0">
          ${product.price}
        </span>
      </div>
    </div>
  );
}

export default function NewCollection({ onSelectProduct }: Props) {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTitleVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    return () => observer.disconnect();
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
        NEW COLLECTION
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onSelect={() => onSelectProduct(product.id)}
          />
        ))}
      </div>
    </section>
  );
}
