import { regularExps } from "../../../../config";




export class RegistroUsuarioHijoDto {


    constructor(
        
        public readonly id: number,
        public readonly username: string,
        public readonly nombres: string,
        public readonly apellidos: string,
        public readonly nit: string,
        public readonly nombre_empresa: string,
        public readonly telefono: string,
        public readonly celular: string,
        public readonly correo_electronico: string,
        public  password: string,
        public  estado: boolean,
        public  created_at: Date,
        public  update_at: Date,
        public  created_by: number,
        public  update_by: number,
        public  correo_validado: boolean,
        public rolId: number,
        public parentId: number,
        public firebase_uid: string | null

    ){}

    static crear( object: { [key:string]: any}): [string?, RegistroUsuarioHijoDto?]  {
        

        const {id,username, nombres, apellidos,nit,nombre_empresa,telefono,celular,correo_electronico,password,estado,created_at, update_at,createdById,updatedById,correo_validado,roleId,parentId, firebase_id} = object

        // if( !username ) return ['Debe ser obligatorio en usuario'];
        // if( !nombres ) return ['Debe ser obligatorio el primer nombre'];
        // if( !apellidos ) return ['Debe ser obligatorio los apellidos'];
        // if( !nit ) return ['Debe ser obligatorio nit de la empresa'];
        // if( !nombre_empresa ) return ['Debe ser obligatorio nombre de la empresa'];
        // if( !correo_electronico ) return ['Debe ser obligatorio correo electrónico'];
        // if( !regularExps.email.test(correo_electronico)) return ['El correo electrónico no es correcto.'];
        // if( !password ) return ['Debe ser obligatorio password o clave'];
        // if( password.length < 6) return ['La contraseña debe ser mayor a 6 carecteres']
        // if( !telefono ) return ['Debe ser obligatorio un telefono'];

        return [undefined, new RegistroUsuarioHijoDto(id,username, nombres,apellidos,nit,nombre_empresa,telefono,celular,correo_electronico,password,estado,created_at, update_at,createdById,updatedById,correo_validado,roleId,parentId, firebase_id)]

    }
}