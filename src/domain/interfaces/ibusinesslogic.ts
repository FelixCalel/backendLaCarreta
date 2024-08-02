
import { Roles } from '../../ts/entity/eRoles';
import { User } from './index';

export interface Role {
    id: number;
    nameRoles: Roles | string; // Assuming you have an enum or type defined for Roles
    createAt: Date;
    updateAt: Date;
    users: User[]; // Assuming you have a User interface defined
    permissions: Permission[]; // Assuming you have a Permission interface defined
  
    // Add more fields as needed based on your actual schema
  }

export interface Permission {
    id: number;
    name: string;
    createAt: Date;
    updateAt: Date;
    roles: Role[]; // Assuming you have a Role interface defined
  
    // Add more fields as needed based on your actual schema
  }