import { regularExps } from "../../../../config";

export class LoginUsuarioDto {

    constructor(
        public readonly correo: string,
        public readonly contrasena: string 
    ){}

    static login(object: { [key: string]: any }): [string?, LoginUsuarioDto?] {
        const { correo, contrasena } = object;

        if (!correo) return ['Debe ingresar un correo electrónico'];
        if (!regularExps.email.test(correo)) return ['El correo electrónico no es correcto'];
        if (!contrasena) return ['Debe ingresar una contraseña'];

        return [undefined, new LoginUsuarioDto(correo, contrasena)];
    }
}
