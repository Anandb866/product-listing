export interface Cart {
  id: number;
  products: CartProduct[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface ProductToDisplay {
  id: number;
  title: string;
  brand?: string;
  price: number;
  category: string;
  description?: string;
  created?: boolean;
  thumbnail: string;
  rating: number;
  added: boolean;
  discountPercentage: number;
}

export interface CartProduct {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountTotal: number;
  thumbnail: string;
}
