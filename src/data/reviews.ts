import type { Review, QualityMetric } from '../types/product';

export const reviewsByProductId: Record<number, Review[]> = {
  1: [
    {
      id: 1,
      author: 'MARCUS T.',
      date: 'JAN 2026',
      rating: 5,
      body: 'The weight of this hoodie is unlike anything I\'ve worn before. Structured exactly as described — the shoulder sits perfectly without any padding. Sized down as recommended and it\'s a clean oversized fit.',
      tags: ['OVERSIZED', 'HEAVYWEIGHT', 'TRUE TO DESCRIPTION'],
    },
    {
      id: 2,
      author: 'ELENA V.',
      date: 'DEC 2025',
      rating: 5,
      body: 'This is a piece you build an outfit around, not one you add to it. The patchwork embroidery is tight and precise. Zero loose threads. The black is a deep, saturated black — not washed out.',
      tags: ['QUALITY CONSTRUCTION', 'RICH COLOR'],
    },
    {
      id: 3,
      author: 'KAI M.',
      date: 'NOV 2025',
      rating: 4,
      body: 'Exceptional fabric, the 400GSM is immediately apparent. Sizing runs large — a full size down gives the intended look. Took one star because delivery was slower than expected.',
      tags: ['HEAVYWEIGHT', 'SIZE DOWN'],
    },
  ],
  2: [
    {
      id: 1,
      author: 'JAMES O.',
      date: 'JAN 2026',
      rating: 5,
      body: 'Clean, minimal, heavy. The screen print sits flat against the fabric — no cracking after multiple washes. White is bright, not off-white. This is what a basic should feel like.',
      tags: ['CRISP WHITE', 'PRINT QUALITY'],
    },
    {
      id: 2,
      author: 'SOFIA R.',
      date: 'DEC 2025',
      rating: 5,
      body: 'Ordered two. The weight is significant — this doesn\'t fall limp. It holds shape. The logo placement is precise. Nothing to critique.',
      tags: ['HEAVYWEIGHT', 'PERFECT FIT'],
    },
  ],
  3: [
    {
      id: 1,
      author: 'DANIEL L.',
      date: 'JAN 2026',
      rating: 5,
      body: 'Same construction quality as the white version, which is exceptional. The black is a true black — depth is consistent throughout the garment. Fit is relaxed without being shapeless.',
      tags: ['TRUE BLACK', 'CONSISTENT QUALITY'],
    },
    {
      id: 2,
      author: 'YUKI A.',
      date: 'DEC 2025',
      rating: 4,
      body: 'Perfect weight, perfect black. The stitching is clean. One note — if you\'re between sizes, size up rather than down for this one specifically.',
      tags: ['SIZE UP IF BETWEEN'],
    },
  ],
  4: [
    {
      id: 1,
      author: 'NOAH B.',
      date: 'JAN 2026',
      rating: 5,
      body: 'The technical fabric drapes unlike standard cotton — it moves with you but retains its structure. The collar stays crisp throughout the day. This is the kind of precision that earns brand loyalty.',
      tags: ['TECHNICAL FABRIC', 'STRUCTURED FIT'],
    },
    {
      id: 2,
      author: 'ISABELLE C.',
      date: 'DEC 2025',
      rating: 5,
      body: 'Flat seams sit completely flush. No bulk at the shoulders. The construction is editorial-grade — the kind of detail you only notice when it\'s done right.',
      tags: ['FLAT SEAM', 'EDITORIAL QUALITY'],
    },
    {
      id: 3,
      author: 'ALEKSEI D.',
      date: 'NOV 2025',
      rating: 5,
      body: 'Wore this for a shoot. The fabric holds under lighting without any sheen or distortion. Sized down one and it\'s exactly the structured silhouette I needed.',
      tags: ['PHOTOGENIC', 'STRUCTURED'],
    },
  ],
};

export const qualityMetricsByProductId: Record<number, QualityMetric[]> = {
  1: [
    { label: 'QUALITY OF MATERIALS', score: 10, max: 10 },
    { label: 'TRUENESS OF SIZE', score: 8, max: 10 },
    { label: 'COMFORT', score: 9, max: 10 },
    { label: 'CONSTRUCTION', score: 10, max: 10 },
  ],
  2: [
    { label: 'QUALITY OF MATERIALS', score: 9, max: 10 },
    { label: 'TRUENESS OF SIZE', score: 10, max: 10 },
    { label: 'COMFORT', score: 10, max: 10 },
    { label: 'CONSTRUCTION', score: 9, max: 10 },
  ],
  3: [
    { label: 'QUALITY OF MATERIALS', score: 9, max: 10 },
    { label: 'TRUENESS OF SIZE', score: 9, max: 10 },
    { label: 'COMFORT', score: 10, max: 10 },
    { label: 'CONSTRUCTION', score: 9, max: 10 },
  ],
  4: [
    { label: 'QUALITY OF MATERIALS', score: 10, max: 10 },
    { label: 'TRUENESS OF SIZE', score: 9, max: 10 },
    { label: 'COMFORT', score: 8, max: 10 },
    { label: 'CONSTRUCTION', score: 10, max: 10 },
  ],
};
