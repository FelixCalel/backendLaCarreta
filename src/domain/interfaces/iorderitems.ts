import {Orders, Product} from './index'

export interface OrderItem {
    id: number;
    orderId: string;
    productId: string;
    quantity: number;
    price: number;
    order: Orders; // Assuming you have an Order interface defined
    product: Product; // Assuming you have a Product interface defined
    createAt: Date;
    updateAt: Date;
    
    // Add more fields as needed based on your actual schema
  }