import { ListUniquePrices, Company } from './index';

export interface Deu {
    idDeu: string;
    companyId: string;
    listUniquePrices: ListUniquePrices[]; // Assuming you have a ListUniquePrices interface defined
    company: Company; // Assuming you have a Company interface defined
  
    // Add more fields as needed based on your actual schema
  }
  