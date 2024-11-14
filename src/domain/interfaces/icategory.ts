import { Product, User } from './index'

export interface Category {
    id: number;
    userId: number;
    categoryName: string;
    createAt: Date;
    updateAt: Date;
    product: Product[]; // Assuming you have a Product interface defined
    createdBy: User; // Assuming you have a User interface defined
  
    // Add more fields as needed based on your actual schema
}