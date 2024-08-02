import {User, Product} from './index'

export interface MonthlySale {
    id: number;
    productId: string;
    customerId: string;
    month: string;
    dateTime: Date;
    customer: User; // Assuming you have a User interface defined
    product: Product; // Assuming you have a Product interface defined
    revenue: number;
    revenueRank: number;
    createAt: Date;
    updateAt: Date;
    
    // Add more fields as needed based on your actual schema
  }