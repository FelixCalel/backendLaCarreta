import { regularExps } from "../../../../config/fnc_regular_expresiones";

export class RecuperarClaveDto {
    constructor(
        public correo_electronico: string,
        public clave?: string, // Clave opcional
        public token?: string   // Token opcional
    ){}

    static recuperar_clave(object: { [key: string]: any }): [string?, RecuperarClaveDto?] {
        const { correo_electronico, clave, token } = object;
    
        if (!correo_electronico) return ['Debe ingresar un correo electrónico'];
        if (!regularExps.email.test(correo_electronico)) return ['El correo electrónico no es correcto.'];
    
        let newUpdateAt = new Date();
        object.update_at = newUpdateAt;
        object.estado = true;
    
        return [undefined, new RecuperarClaveDto(correo_electronico, clave, token)];
    }
    
}