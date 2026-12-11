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
