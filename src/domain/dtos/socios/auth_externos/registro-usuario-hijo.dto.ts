import { regularExps } from "../../../../config";

export class RegistroUsuarioHijoDto {
    constructor(
        public id: number,
        public nombre: string,
        public apellido: string,
        public correo: string,
        public contrasena: string,
        public estaActivo: boolean = true,
        public creadoEl: Date = new Date(),
        public actualizadoEl: Date = new Date(),
        public correoValidado: boolean = false,
        public firebase_uid: string
    ){}

    static crear(object: { [key: string]: any }): [string?, RegistroUsuarioHijoDto?] {
        const {
            id,
            nombre,
            apellido,
            correo,
            contrasena,
            estaActivo = true,
            creadoEl = new Date(),
            actualizadoEl = new Date(),
            correoValidado = false,
            firebase_uid
        } = object;

        if (!nombre) return ['Debe ser obligatorio el primer nombre'];
        if (!apellido) return ['Debe ser obligatorio el apellido'];
        if (!correo) return ['Debe ser obligatorio el correo electrónico'];
        if (!regularExps.email.test(correo)) return ['El correo electrónico no es correcto'];
        if (!contrasena) return ['Debe ser obligatorio la contraseña'];
        if (contrasena.length < 6) return ['La contraseña debe ser mayor a 6 caracteres'];

        return [undefined, new RegistroUsuarioHijoDto(
            id,
            nombre,
            apellido,
            correo,
            contrasena,
            estaActivo,
            creadoEl,
            actualizadoEl,
            correoValidado,
            firebase_uid
        )];
    }
}
