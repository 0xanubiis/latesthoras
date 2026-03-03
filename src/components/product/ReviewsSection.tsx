import { useState } from 'react';
import type { Review, QualityMetric } from '../../types/product';
import RatingDisplay from './RatingDisplay';

interface Props {
  reviews: Review[];
  metrics: QualityMetric[];
}

const TABS = ['REVIEWS', 'PHOTOS', 'QUESTIONS'] as const;
type Tab = typeof TABS[number];

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M5 0.8L6.12 3.48L9 3.73L6.88 5.6L7.57 8.4L5 6.9L2.43 8.4L3.12 5.6L1 3.73L3.88 3.48L5 0.8Z"
            fill={star <= rating ? '#FFFFFF' : 'transparent'}
            stroke="#FFFFFF"
            strokeWidth="0.7"
            strokeOpacity={star <= rating ? '1' : '0.25'}
          />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '2rem', marginBottom: '2rem' }}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-white text-[11px] tracking-[0.2em] uppercase font-medium mb-1">
            {review.author}
          </p>
          <StarRow rating={review.rating} />
        </div>
        <p className="text-white/30 text-[9px] tracking-[0.15em] uppercase">
          {review.date}
        </p>
      </div>

      <p className="text-white/70 text-[12px] leading-[1.8] tracking-wide mb-4">
        {review.body}
      </p>

      <div className="flex flex-wrap gap-2">
        {review.tags.map((tag) => (
          <span
            key={tag}
            className="text-white/40 text-[8px] tracking-[0.2em] uppercase"
            style={{
              padding: '4px 8px',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ReviewsSection({ reviews, metrics }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('REVIEWS');

  return (
    <section
      className="py-24 px-[6%]"
      style={{ backgroundColor: '#1A1A1A', borderTop: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div
        className="grid gap-16"
        style={{ gridTemplateColumns: '1fr 340px' }}
      >
        <div>
          <h2
            className="text-white uppercase mb-12"
            style={{
              fontSize: 'clamp(3rem, 5vw, 4rem)',
              fontFamily: 'Impact, "Anton", "Bebas Neue", "Arial Black", sans-serif',
              letterSpacing: '-0.02em',
              lineHeight: '0.9',
            }}
          >
            REVIEWS
          </h2>

          <div
            className="flex gap-8 mb-10"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0' }}
          >
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="text-[10px] tracking-[0.25em] uppercase pb-4 transition-colors"
                style={{
                  color: activeTab === tab ? '#FFFFFF' : 'rgba(255,255,255,0.3)',
                  borderBottom: activeTab === tab ? '1px solid #FFFFFF' : '1px solid transparent',
                  marginBottom: '-1px',
                }}
              >
                {tab} {tab === 'REVIEWS' && `(${reviews.length})`}
              </button>
            ))}
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            {activeTab === 'REVIEWS' && (
              <div className="pt-8">
                {reviews.length > 0 ? (
                  reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))
                ) : (
                  <p className="text-white/30 text-[11px] tracking-[0.2em] uppercase py-12 text-center">
                    NO REVIEWS YET
                  </p>
                )}
              </div>
            )}

            {activeTab === 'PHOTOS' && (
              <div className="pt-8">
                <p className="text-white/30 text-[11px] tracking-[0.2em] uppercase py-12 text-center">
                  NO PHOTOS YET
                </p>
              </div>
            )}

            {activeTab === 'QUESTIONS' && (
              <div className="pt-8">
                <p className="text-white/30 text-[11px] tracking-[0.2em] uppercase py-12 text-center">
                  NO QUESTIONS YET
                </p>
              </div>
            )}
          </div>
        </div>

        <div style={{ borderLeft: '1px solid rgba(255,255,255,0.08)', paddingLeft: '2.5rem' }}>
          <RatingDisplay reviews={reviews} metrics={metrics} />
        </div>
      </div>
    </section>
  );
}
