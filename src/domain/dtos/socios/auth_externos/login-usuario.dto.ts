import { regularExps } from "../../../../config";

export class LoginUsuarioDto {

    constructor(
        public readonly identifier: string, // Can be email or phone
        public readonly contrasena: string,
        public readonly trustToken?: string
    ) { }

    static login(object: { [key: string]: any }): [string?, LoginUsuarioDto?] {
        const { identifier, contrasena, trustToken } = object;

        if (!identifier) return ['Debe ingresar un correo electrónico o teléfono'];

        // Basic validation: if it looks like an email, validate as email. 
        // If it looks like a phone (digits, +, spaces), validate as phone.
        // For simplicity, we just ensure it's not empty string here, 
        // service will handle the specific lookup.

        if (!contrasena) return ['Debe ingresar una contraseña'];

        return [undefined, new LoginUsuarioDto(identifier, contrasena, trustToken)];
    }
}
