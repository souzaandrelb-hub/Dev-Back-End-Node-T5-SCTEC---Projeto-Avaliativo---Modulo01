export interface Customer {
  customerId: number;
  name: string;
  email: string;
  cpf: string;
}

export interface Product {
  productId: number;
  name: string;
  price: number;
}

export interface Inventory {
  productId: number;
  quantity: number;
  minimumStock: number;
}

export interface InventoryWithProductName extends Inventory {
  ProductName: string;
}

export interface Order {
  orderId: number;
  customerId: number;
  orderDate: Date;
  status: OrderStatus;
}

export interface OrderItemInput {
  productId: number;
  quantity: number;
}

export interface CreateOrderInput {
  customerId: number;
  items: OrderItemInput[];
}

export type OrderStatus = 
| "PENDING"
| "PAID"
| "CANCELED"
| "COMPLETED";

export interface OrderItem {
  orderId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
}