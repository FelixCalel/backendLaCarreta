import { User } from './index';

export interface PhoneNumber {
    id: number;
    contactId: string;
    phoneNumber: number;
    createAt: Date;
    updateAt: Date;
    contactInformation: ContactInformation; // Assuming you have a ContactInformation interface defined
  
    // Add more fields as needed based on your actual schema
  }

export interface ContactInformation {
    id: number;
    userId: number;
    firstName: string;
    lastName?: string | null;
    createAt: Date;
    updateAt: Date;
    phone: PhoneNumber[]; // Assuming you have a PhoneNumber interface defined
    address: Address[]; // Assuming you have an Address interface defined
    user: User; // Assuming you have a User interface defined
  
    // Add more fields as needed based on your actual schema
}

export interface Address {
    id: number;
    contactId: string;
    typeStateId: string;
    addressLine1: string;
    addressLine2?: string | null;
    addressLine3?: string | null;
    city: string;
    zipCode: number;
    createAt: Date;
    updateAt: Date;
    typeState: TypeState; // Assuming you have a TypeState interface defined
    contactInformation: ContactInformation; // Assuming you have a ContactInformation interface defined
  
    // Add more fields as needed based on your actual schema
  }
  
  // Assuming you have defined interfaces for related models like TypeState and ContactInformation
export interface TypeState {
    id: number;
    typeState: string;
    createAt: Date;
    updateAt: Date;
    addressType: Address[]; // Assuming you have an Address interface defined
  
    // Add more fields as needed based on your actual schema
}
  