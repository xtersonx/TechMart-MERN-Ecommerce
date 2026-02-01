export interface OrderItem {
  product: string; // product id
  quantity: number;
}

export interface Order {
  _id: string;
  user: string;
  items: { product: any; quantity: number }[]; // backend might populate product
  totalPrice: number;
  status?: string;
  createdAt?: string;
}
