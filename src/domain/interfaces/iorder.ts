import { 
    User,
    OrderItem } from './index'

export interface Orders {
    idOrders: string;
    id: number;
    userId: number;
    orderDate: Date;
    totalAmout: number;
    status: string;
    userOrder: User; // Assuming you have a User interface defined
    orderItems: OrderItem[];
    createAt: Date;
    updateAt: Date;
    
    // Add more fields as needed based on your actual schema
  
    // Prisma specific field
    _count?: {
      orderItems?: string;
    };
  }