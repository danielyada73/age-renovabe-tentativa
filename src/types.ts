export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  image: string;
  slug: string;
  rating: number;
  reviewsCount?: number;
  discountBadge?: string;
  installments?: string;
  category?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
}
