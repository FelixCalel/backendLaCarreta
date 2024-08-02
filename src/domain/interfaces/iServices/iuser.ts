import { 
    Orders,
    Product,
    MonthlySale, 
    TopSale,
    ListUniquePrices,
    ListsOfAllPrices,
    Category,
    ContactInformation,
    DescImg,
    Role,
     } from "../index";
     
export interface User {
    id: number;
    cxId: string;
    roleId: number;
    userName: string;
    email: string;
    password: string;
    img?: string | null;
    google: boolean;
    microsoft: boolean;
    isActive: boolean;
    isValidated: boolean;
    createdAt: Date;
    updatedAt: Date;
    role: Role; // Assuming you have a Role interface defined
    contactInfo: ContactInformation[];
    orders: Orders[];
    monthlySale: MonthlySale[];
    topSale: TopSale[];
    cateCreatedBy: Category[];
    descImgCreated: DescImg[];
    prodructCreated: Product[];
    allPrcCreatedBy: ListsOfAllPrices[];
    uniPriceCreated: ListUniquePrices[];
  
    // Add more fields as needed based on your actual schema
  
    // Prisma specific field
    _count?: {
      contactInfo?: string;
      orders?: string;
      monthlySale?: string;
      topSale?: string;
      cateCreatedBy?: string;
      descImgCreated?: string;
      prodructCreated?: string;
      allPrcCreatedBy?: string;
      uniPriceCreated?: string;
    };
}
