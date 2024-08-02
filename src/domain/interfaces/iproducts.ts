import {
    User,
    OrderItem,
    MonthlySale,
    TopSale,
    Category
} from './index'
  
export interface Product {
    id: string;
    categoryId: string;
    userId: string;
    nameProduct: string;
    price: number;
    imgMainProduct?: string | null;
    isActive: boolean;
    createAt: Date;
    updateAt: Date;
    createdBy: User; // Assuming you have a User interface defined
    category: Category; // Assuming you have a Category interface defined
    description: DescriptionProduct[];
    orderItems: OrderItem[];
    monthlySale: MonthlySale[];
    topSale: TopSale[];
  
    // Add more fields as needed based on your actual schema
}

export interface DescriptionProduct {
    id: string;
    desc: string;
    desc1?: string | null;
    stock: number;
    descImg: DescImg[]; // Assuming you have a DescImg interface defined
    product: Product; // Assuming you have a Product interface defined
    productId: string;
    createAt: Date;
    updateAt: Date;
  
    // Add more fields as needed based on your actual schema
  }

export interface DescImg {
    id: string;
    userId: string;
    descriptionProductId: string;
    imgs?: string | null;
    descriptionProduct: DescriptionProduct; // Assuming you have a DescriptionProduct interface defined
    createAt: Date;
    updateAt: Date;
    createdBy: User; // Assuming you have a User interface defined
  
    // Add more fields as needed based on your actual schema
  }