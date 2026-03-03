import { useState } from 'react';
import type { Product } from '../../types/product';
import ProductThumbnails from './ProductThumbnails';
import ProductImage from './ProductImage';
import ProductInfo from './ProductInfo';

interface Props {
  product: Product;
}

export default function ProductHero({ product }: Props) {
  const [activeImage, setActiveImage] = useState(product.images[0]);

  return (
    <section
      className="px-4 sm:px-[6%] py-12 sm:py-16"
      style={{ backgroundColor: '#1A1A1A' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[18%_44%_1fr] gap-6 lg:gap-8">
        <ProductThumbnails
          product={product}
          activeImage={activeImage}
          onSelect={setActiveImage}
        />
        <ProductImage src={activeImage} alt={product.name} />
        <ProductInfo product={product} />
      </div>
    </section>
  );
}
