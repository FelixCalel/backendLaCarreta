import { Deu } from './index';

export interface Company {
    idCompany: string;
    deu: Deu[]; // Assuming you have a Deu interface defined
  
    // Add more fields as needed based on your actual schema
  }