import { User, ListUniquePrices } from './index';

export interface ListsOfAllPrices {
    idListAllPrice: string;
    userId: number;
    listUniquePrices: ListUniquePrices[]; // Assuming you have a ListUniquePrices interface defined
    createAt: Date;
    updateAt: Date;
    createdBy: User; // Assuming you have a User interface defined
  
    // Add more fields as needed based on your actual schema
}
  