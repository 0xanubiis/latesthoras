import { useState } from 'react';
import type { Product } from '../../types/product';

interface Props {
  product: Product;
}

export default function ProductInfo({ product }: Props) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-4 flex flex-col gap-10">
      <div>
        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-6">
          DETAILS / SIZING
        </p>

        <div className="flex flex-col gap-2 mb-8">
          {product.details.map((line, i) => (
            <p key={i} className="text-white/60 text-[10px] tracking-[0.15em] uppercase leading-relaxed">
              {line}
            </p>
          ))}
        </div>
      </div>

      <div>
        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4">
          SIZE
        </p>
        <div className="flex gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className="text-[11px] tracking-[0.15em] uppercase font-medium transition-micro active:scale-[0.96]"
              style={{
                padding: '10px 14px',
                backgroundColor: selectedSize === size ? '#FFFFFF' : 'transparent',
                color: selectedSize === size ? '#1A1A1A' : '#FFFFFF',
                border: selectedSize === size ? '1px solid #FFFFFF' : '1px solid rgba(255,255,255,0.25)',
              }}
              onMouseEnter={(e) => {
                if (selectedSize !== size) {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedSize !== size) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              {size}
            </button>
          ))}
        </div>
        {!selectedSize && (
          <p className="text-white/30 text-[9px] tracking-[0.2em] uppercase mt-3">
            SELECT A SIZE TO CONTINUE
          </p>
        )}
      </div>

      <div>
        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4">
          COLOR
        </p>
        <div className="flex gap-3">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className="w-7 h-7 flex-shrink-0 transition-micro active:scale-[0.96]"
              style={{
                backgroundColor: color,
                border: selectedColor === color ? '2px solid #FFFFFF' : '1px solid rgba(255,255,255,0.25)',
                outline: selectedColor === color ? '1px solid rgba(255,255,255,0.4)' : 'none',
                outlineOffset: '2px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <button
          onClick={handleAddToCart}
          className="w-full text-[11px] tracking-[0.35em] uppercase font-medium transition-button-click"
          style={{
            padding: '18px 24px',
            backgroundColor: selectedSize ? '#FFFFFF' : 'rgba(255,255,255,0.15)',
            color: selectedSize ? '#1A1A1A' : 'rgba(255,255,255,0.4)',
            border: 'none',
            cursor: selectedSize ? 'pointer' : 'not-allowed',
          }}
          onMouseEnter={(e) => {
            if (selectedSize) {
              e.currentTarget.style.opacity = '0.85';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseLeave={(e) => {
            if (selectedSize) {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.transform = 'translateY(0)';
            }
          }}
        >
          {added ? 'ADDED TO CART' : 'ADD TO CART'}
        </button>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
        <p className="text-white/50 text-[11px] tracking-[0.08em] leading-[1.8]">
          {product.description}
        </p>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
        <div className="flex flex-col gap-3">
          {['FREE SHIPPING ON ORDERS OVER 1000 EGP', 'COMPLIMENTARY RETURNS — 30 DAYS', 'DUTY-FREE SHIPPING WORLDWIDE'].map((line) => (
            <p key={line} className="text-white/30 text-[9px] tracking-[0.2em] uppercase">
              — {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
