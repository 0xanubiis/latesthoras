import type { Review, QualityMetric } from '../../types/product';

interface Props {
  reviews: Review[];
  metrics: QualityMetric[];
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M6 1L7.35 4.18L10.8 4.5L8.25 6.72L9.09 10.1L6 8.28L2.91 10.1L3.75 6.72L1.2 4.5L4.65 4.18L6 1Z"
        fill={filled ? '#FFFFFF' : 'transparent'}
        stroke="#FFFFFF"
        strokeWidth="0.8"
        strokeOpacity={filled ? '1' : '0.3'}
      />
    </svg>
  );
}

export default function RatingDisplay({ reviews, metrics }: Props) {
  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  return (
    <div className="flex flex-col gap-10 pt-4">
      <div>
        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-8">
          QUALITY RATING
        </p>

        <div className="flex items-end gap-4 mb-6">
          <span
            className="text-white leading-none"
            style={{
              fontSize: 'clamp(4rem, 6vw, 5rem)',
              fontFamily: 'Impact, "Anton", "Bebas Neue", "Arial Black", sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            {avgRating.toFixed(1)}
          </span>
          <div className="pb-2">
            <div className="flex gap-1 mb-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon key={star} filled={star <= Math.round(avgRating)} />
              ))}
            </div>
            <p className="text-white/40 text-[9px] tracking-[0.2em] uppercase">
              {reviews.length} REVIEWS
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
        {metrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-white/50 text-[9px] tracking-[0.2em] uppercase">
                {metric.label}
              </span>
              <span className="text-white text-[11px] tracking-wider font-light">
                {metric.score}/{metric.max}
              </span>
            </div>
            <div
              className="w-full h-[1px] relative"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
            >
              <div
                className="absolute top-0 left-0 h-full"
                style={{
                  width: `${(metric.score / metric.max) * 100}%`,
                  backgroundColor: '#FFFFFF',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
        <div className="flex flex-col gap-2">
          {[
            { label: '5 STARS', count: reviews.filter(r => r.rating === 5).length },
            { label: '4 STARS', count: reviews.filter(r => r.rating === 4).length },
            { label: '3 STARS', count: reviews.filter(r => r.rating === 3).length },
            { label: '2 STARS', count: reviews.filter(r => r.rating === 2).length },
            { label: '1 STAR', count: reviews.filter(r => r.rating === 1).length },
          ].map(({ label, count }) => (
            <div key={label} className="flex items-center gap-4">
              <span className="text-white/30 text-[9px] tracking-[0.15em] w-14 flex-shrink-0">
                {label}
              </span>
              <div className="flex-1 h-[1px] relative" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                <div
                  className="absolute top-0 left-0 h-full"
                  style={{
                    width: reviews.length ? `${(count / reviews.length) * 100}%` : '0%',
                    backgroundColor: 'rgba(255,255,255,0.4)',
                  }}
                />
              </div>
              <span className="text-white/30 text-[9px] w-4 text-right flex-shrink-0">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
