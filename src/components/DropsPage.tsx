import { useState, useEffect, useRef } from 'react';
import { products } from '../data/products';
import type { Product } from '../types/product';

interface DropsPageProps {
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
        animationDelay: `${index * 0.04}s`,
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

interface DropSectionProps {
  title: string;
  subtitle: string;
  onSelectProduct: (id: number) => void;
}

function DropSection({ title, subtitle, onSelectProduct }: DropSectionProps) {
  const [sectionVisible, setSectionVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSectionVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const placeholderCards = Array(8).fill(null).map((_, i) => ({
    ...products[i % products.length],
    id: Math.random() * 10000,
  }));

  return (
    <section ref={sectionRef} className="mb-32">
      <div
        className="mb-12 opacity-0"
        style={{
          animation: sectionVisible ? 'sectionFadeUp 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' : 'none',
        }}
      >
        <h2
          className="text-white uppercase mb-2"
          style={{
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          {title}
        </h2>
        <p
          className="text-white uppercase"
          style={{
            fontSize: 'clamp(9px, 1.5vw, 11px)',
            letterSpacing: '0.2em',
            opacity: 0.5,
          }}
        >
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {placeholderCards.map((product, index) => (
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

export default function DropsPage({ onSelectProduct }: DropsPageProps) {
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeaderVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ backgroundColor: '#1A1A1A', minHeight: '100vh' }}>
      <div className="pt-[100px] sm:pt-[120px] pb-20 sm:pb-32 px-4 sm:px-[6%]">
        <div
          className="text-center mb-20 sm:mb-32 opacity-0"
          style={{
            animation: headerVisible ? 'sectionFadeUp 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) forwards' : 'none',
          }}
        >
          <h1
            className="text-white uppercase mb-3"
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 5rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            DROPS
          </h1>
          <p
            className="text-white uppercase"
            style={{
              fontSize: 'clamp(10px, 2vw, 12px)',
              letterSpacing: '0.25em',
              opacity: 0.5,
            }}
          >
            Limited Releases
          </p>
        </div>

        <DropSection
          title="DROP 01"
          subtitle="WINTER COLLECTION 2026"
          onSelectProduct={onSelectProduct}
        />

        <DropSection
          title="DROP 02"
          subtitle="STREET ESSENTIALS"
          onSelectProduct={onSelectProduct}
        />

        <DropSection
          title="DROP 03"
          subtitle="MONOCHROME SERIES"
          onSelectProduct={onSelectProduct}
        />
      </div>
    </div>
  );
}
