
export interface ApiProduct {
  id: number;
  title: string;
  brand: string | null;
  sku: string;
  rating: number;
  price: number;
  thumbnail: string;
}

export interface Product {
  id: number;
  title: string;
  brand: string;
  sku: string;
  rating: number;
  price: number;
  thumbnail?: string;
}


export interface NewProduct {
  title: string;
  brand: string;
  sku: string;
  price: number;
}

export interface ApiResponse {
  products: ApiProduct[];
  total: number;
  skip: number;
  limit: number;
}