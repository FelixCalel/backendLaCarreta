import { regularExps } from "../../../../config";


export class LoginUsuarioDto {

    constructor(
        public readonly correo_electronico: string,
        public readonly password: string 
    ){}


    static login ( object: { [key:string]: any}): [string?, LoginUsuarioDto?]  {
       const  {correo_electronico, password} = object
       if(!correo_electronico) return ['Debe ingrsar un correo electornico'];
       if( !regularExps.email.test(correo_electronico)) return ['El correo electrónico no es correcto.'];
       if(!password) return ['Debe ingresar una contraseña']

       return [undefined,new LoginUsuarioDto(correo_electronico, password)];
       
    
    }


}