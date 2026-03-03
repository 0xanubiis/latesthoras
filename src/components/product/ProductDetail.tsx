import { getProductById } from '../../data/products';
import { reviewsByProductId, qualityMetricsByProductId } from '../../data/reviews';
import ProductHero from './ProductHero';
import RelevantProducts from './RelevantProducts';
import ReviewsSection from './ReviewsSection';

interface Props {
  productId: number;
  onSelectProduct: (id: number) => void;
}

export default function ProductDetail({ productId, onSelectProduct }: Props) {
  const product = getProductById(productId);
  const reviews = reviewsByProductId[productId] ?? [];
  const metrics = qualityMetricsByProductId[productId] ?? [];

  if (!product) {
    return (
      <div className="pt-[90px] flex items-center justify-center min-h-screen" style={{ backgroundColor: '#1A1A1A' }}>
        <p className="text-white/30 text-[11px] tracking-[0.3em] uppercase">PRODUCT NOT FOUND</p>
      </div>
    );
  }

  return (
    <div className="pt-[90px]" style={{ backgroundColor: '#1A1A1A' }}>
      <ProductHero product={product} />
      <RelevantProducts currentProductId={productId} onSelectProduct={onSelectProduct} />
      <ReviewsSection reviews={reviews} metrics={metrics} />
    </div>
  );
}
