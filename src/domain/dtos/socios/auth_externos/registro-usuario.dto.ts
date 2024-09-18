import { regularExps } from "../../../../config/fnc_regular_expresiones";

export class RegistroUsuarioDto {
    constructor(
        public id: number,
        public nombre: string,
        public apellido: string,
        public correo: string,
        public contrasena: string,
        public telefono: number,
        public estaActivo: boolean = true,
        public creadoEl: Date = new Date(),
        public actualizadoEl: Date = new Date(),  
        public correoValidado: boolean = false,
        public firebase_uid: string,
        public paisId: number
    ) {}

    static crear(object: { [key: string]: any }): [string?, RegistroUsuarioDto?] {
        const {
            id,
            nombre,
            apellido,
            correo,
            contrasena,
            telefono,
            estaActivo = true,
            correoValidado = false,
            firebase_uid,
            paisId,
            creadoEl = new Date(), 
            actualizadoEl = new Date()  
        } = object;

        if (!nombre) return ['Debe ser obligatorio el primer nombre'];
        if (!apellido) return ['Debe ser obligatorio los apellidos'];
        if (!correo) return ['Debe ser obligatorio el correo electrónico'];
        if (!regularExps.email.test(correo)) return ['El correo electrónico no es correcto'];
        if (!contrasena) return ['Debe ser obligatorio la contraseña'];
        if (contrasena.length < 6) return ['La contraseña debe ser mayor a 6 caracteres'];

        return [undefined, new RegistroUsuarioDto(
            id,
            nombre,
            apellido,
            correo,
            contrasena,
            telefono,
            estaActivo,
            paisId,
            creadoEl,  
            actualizadoEl,  
            correoValidado,
            firebase_uid
        )];
    }
}
