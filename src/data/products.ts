import type { Product } from '../types/product';

export const products: Product[] = [
  {
    id: 1,
    name: 'STRUCTURE HOODIE',
    price: '198',
    image: '/Gothic_Black_Star_Patchwork_Hoodie_Men_Clothing_Oversized_Loose_Fashion_Embroidered_Hooded_Pullover.jpg',
    images: [
      '/Gothic_Black_Star_Patchwork_Hoodie_Men_Clothing_Oversized_Loose_Fashion_Embroidered_Hooded_Pullover.jpg',
      '/download_(10).jpg',
      '/download_(11).jpg',
      '/download_11_copy.jpg',
    ],
    category: 'FW26 / DROP 01',
    description: 'An architectural silhouette built from heavy-weight French terry. Oversized proportions with deliberate structure at the shoulder. A uniform for those who move with intention.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    details: [
      '400GSM FRENCH TERRY — 90% COTTON, 10% POLYESTER',
      'OVERSIZED FIT — SIZE DOWN FOR STANDARD',
      'EMBROIDERED PATCHWORK DETAIL',
      'RIBBED CUFFS AND HEM',
      'GARMENT DYE — COLD WASH ONLY',
    ],
    colors: ['#1A1A1A', '#E6E6E6', '#4A4A4A'],
  },
  {
    id: 2,
    name: 'LOGO TEE WHITE',
    price: '68',
    image: '/download_(11).jpg',
    images: [
      '/download_(11).jpg',
      '/download_11_copy.jpg',
      '/download_(9).jpg',
    ],
    category: 'FW26 / DROP 01',
    description: 'Heavyweight cotton jersey cut for presence. Screen printed HORAS wordmark at the chest. The foundation of the uniform.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    details: [
      '240GSM RING-SPUN COTTON — 100% COTTON',
      'RELAXED FIT — TRUE TO SIZE',
      'SCREEN PRINT LOGO — CHEST PLACEMENT',
      'DOUBLE-STITCHED HEM',
      'MACHINE WASH COLD — TUMBLE DRY LOW',
    ],
    colors: ['#E6E6E6', '#1A1A1A'],
  },
  {
    id: 3,
    name: 'LOGO TEE BLACK',
    price: '68',
    image: '/download_(10).jpg',
    images: [
      '/download_(10).jpg',
      '/download_(9).jpg',
      '/download_(11).jpg',
    ],
    category: 'FW26 / DROP 01',
    description: 'The same cut. The inverse identity. 240GSM cotton carries the mark in white. Worn once, worn always.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    details: [
      '240GSM RING-SPUN COTTON — 100% COTTON',
      'RELAXED FIT — TRUE TO SIZE',
      'SCREEN PRINT LOGO — CHEST PLACEMENT',
      'DOUBLE-STITCHED HEM',
      'MACHINE WASH COLD — TUMBLE DRY LOW',
    ],
    colors: ['#1A1A1A', '#E6E6E6'],
  },
];

export const getProductById = (id: number): Product | undefined =>
  products.find((p) => p.id === id);
