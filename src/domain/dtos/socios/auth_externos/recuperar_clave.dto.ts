import { regularExps } from "../../../../config/fnc_regular_expresiones";

export class RecuperarClaveDto {
    constructor(
        public readonly correo: string,
        public readonly clave?: string,
        public readonly token?: string  
    ){}

    static recuperarClave(object: { [key: string]: any }): [string?, RecuperarClaveDto?] {
        const { correo, clave, token } = object;
    
        if (!correo) return ['Debe ingresar un correo electrónico'];
        if (!regularExps.email.test(correo)) return ['El correo electrónico no es correcto'];
    
        // Actualización de propiedades adicionales si fuera necesario en el futuro
        let newUpdateAt = new Date();
        object.update_at = newUpdateAt;
        object.estado = true;
    
        return [undefined, new RecuperarClaveDto(correo, clave, token)];
    }
}
