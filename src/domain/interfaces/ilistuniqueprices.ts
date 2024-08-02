import { ListsOfAllPrices, User, Deu} from './index';

export interface ListUniquePrices {
    idListUni: string;
    listAllPriceId: string;
    userId: number;
    listAllPrice: ListsOfAllPrices; // Assuming you have a ListsOfAllPrices interface defined
    createAt: Date;
    updateAt: Date;
    createdBy: User; // Assuming you have a User interface defined
    deu: Deu[];
    
    // Add more fields as needed based on your actual schema
  }