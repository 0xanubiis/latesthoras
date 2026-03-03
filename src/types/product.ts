export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  images: string[];
  category: string;
  description: string;
  sizes: string[];
  details: string[];
  colors: string[];
  isDrop?: boolean;
}

export interface Review {
  id: number;
  author: string;
  date: string;
  rating: number;
  body: string;
  tags: string[];
}

export interface QualityMetric {
  label: string;
  score: number;
  max: number;
}

export interface DiscountCode {
  id: string;
  code: string;
  percentage: number;
  createdAt: string;
}

export interface OrderItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  address: string;
  items: OrderItem[];
  totalPrice: number;
  discountCode?: string;
  discountAmount?: number;
  orderDate: string;
}
