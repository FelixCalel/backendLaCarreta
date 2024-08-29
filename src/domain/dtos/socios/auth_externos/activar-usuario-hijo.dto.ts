import { regularExps } from "../../../../config/fnc_regular_expresiones";


export class ActivarUsuarioHijoDto {
    constructor(
        public readonly id: number, 
        public readonly nombre: string,
        public readonly apellido: string,
        public readonly correo: string, 
        public contrasena: string, 
        public readonly creadoEl: Date = new Date(), 
        public actualizadoEl: Date = new Date(), 
        public telefono: number,
        public firebase_uid: string,
        public estaActivo: boolean = true, 
        public correoValidado: boolean = false 
    ){}

    static actualizar(object: { [key: string]: any }): [string?, ActivarUsuarioHijoDto?] {
        const {
            id,
            nombre,
            apellido,
            correo,
            contrasena,
            creadoEl = new Date(),
            actualizadoEl = new Date(),
            telefono,
            firebase_uid,
            estaActivo = true,
            correoValidado = false
        } = object;

            if( !nombre ) return ['Debe ser obligatorio el primer nombre'];
            if( !apellido ) return ['Debe ser obligatorio los apellidos'];
            if( !correo ) return ['Debe ser obligatorio correo electrónico'];
            if( !regularExps.email.test(correo)) return ['El correo electrónico no es correcto.'];
            if( !contrasena ) return ['Debe ser obligatorio password o clave'];
            if( contrasena.length < 6) return ['La contraseña debe ser mayor a 6 carecteres']

        return [undefined, new ActivarUsuarioHijoDto(
            id,
            nombre,
            apellido,
            correo,
            contrasena,
            creadoEl,
            actualizadoEl,
            telefono,
            firebase_uid,
            estaActivo,
            correoValidado
        )];
    }
}
