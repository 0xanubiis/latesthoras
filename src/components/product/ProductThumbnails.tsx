import type { Product } from '../../types/product';

interface Props {
  product: Product;
  activeImage: string;
  onSelect: (src: string) => void;
}

export default function ProductThumbnails({ product, activeImage, onSelect }: Props) {
  return (
    <div className="flex flex-col pt-4">
      <div className="mb-10">
        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3">
          {product.category}
        </p>
        <h1
          className="text-white uppercase leading-[0.9]"
          style={{
            fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            fontFamily: 'Impact, "Anton", "Bebas Neue", "Arial Black", sans-serif',
            letterSpacing: '-0.01em',
          }}
        >
          {product.name}
        </h1>
        <p className="text-white text-[18px] tracking-[0.05em] mt-4 font-light">
          ${product.price}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {product.images.map((src, i) => (
          <button
            key={i}
            onClick={() => onSelect(src)}
            className="block w-full overflow-hidden transition-micro active:scale-[0.98]"
            style={{
              border: activeImage === src ? '1px solid rgba(255,255,255,0.9)' : '1px solid rgba(255,255,255,0.15)',
            }}
            onMouseEnter={(e) => {
              if (activeImage !== src) {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeImage !== src) {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
              }
            }}
          >
            <div className="aspect-[3/4] overflow-hidden" style={{ backgroundColor: '#E6E6E6' }}>
              <img
                src={src}
                alt={`${product.name} view ${i + 1}`}
                className="w-full h-full object-cover transition-smooth"
                style={{ opacity: activeImage === src ? 1 : 0.6 }}
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
