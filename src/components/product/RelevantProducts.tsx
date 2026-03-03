import { useState } from 'react';
import { products } from '../../data/products';
import type { Product } from '../../types/product';

interface Props {
  currentProductId: number;
  onSelectProduct: (id: number) => void;
}

function ProductCard({ product, onSelect }: { product: Product; onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="cursor-pointer"
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="w-full overflow-hidden mb-4"
        style={{ aspectRatio: '3/4', backgroundColor: '#E6E6E6' }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-smooth"
          style={{
            transform: hovered ? 'scale(1.06) rotate(0.5deg)' : 'scale(1)',
            filter: hovered ? 'brightness(1.05)' : 'brightness(1)',
          }}
        />
      </div>
      <div className="flex items-end justify-between">
        <span className="text-white text-[11px] tracking-[0.1em] uppercase font-medium">
          {product.name}
        </span>
        <span className="text-white/60 text-[11px] tracking-wider font-light">
          ${product.price}
        </span>
      </div>
    </div>
  );
}

export default function RelevantProducts({ currentProductId, onSelectProduct }: Props) {
  const relevant = products.filter((p) => p.id !== currentProductId).slice(0, 3);

  return (
    <section className="py-24 px-[6%]" style={{ backgroundColor: '#1A1A1A', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <h2
        className="text-white uppercase text-center mb-20"
        style={{
          fontSize: 'clamp(4rem, 8vw, 6rem)',
          fontFamily: 'Impact, "Anton", "Bebas Neue", "Arial Black", sans-serif',
          letterSpacing: '-0.02em',
          lineHeight: '0.9',
        }}
      >
        RELEVANT
      </h2>

      <div className="grid grid-cols-3 gap-8">
        {relevant.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={() => onSelectProduct(product.id)}
          />
        ))}
      </div>
    </section>
  );
}
