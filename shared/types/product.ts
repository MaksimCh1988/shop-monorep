export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CreateProductRequest {
  title: string;
  price: number;
  description: string;
  category: string;
  image?: string;
}

export interface UpdateProductRequest {
  title?: string;
  price?: number;
  description?: string;
  category?: string;
  image?: string;
}

export interface UpdateProductRequestWithId extends UpdateProductRequest {
  id: number;
}

export interface ProductFormData {
  id?: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image?: string;
}

export type SortOption =
  | 'price-asc'
  | 'price-desc'
  | 'rating-asc'
  | 'rating-desc'
  | 'none';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}
