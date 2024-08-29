import { regularExps } from "../../../../config";

export class ValidateUsuarioDto {
    constructor(
        public readonly id: number,  
        public readonly correo: string, 
        public actualizadoEl: Date = new Date(), 
        public estaActivo: boolean = true, 
        public correoValidado: boolean = false 
    ){}

    static validarAlta(object: { [key: string]: any }): [string?, ValidateUsuarioDto?] {
        const { id, correo, estaActivo, actualizadoEl, correoValidado } = object;

        if (!correo) return ['Debe ingresar un correo electrónico'];
        if (!regularExps.email.test(correo)) return ['El correo electrónico no es correcto'];

        // Actualización automática de los campos de estado y fecha de actualización
        object.actualizadoEl = new Date();
        object.estaActivo = true;

        return [undefined, new ValidateUsuarioDto(id, correo, actualizadoEl, estaActivo, correoValidado)];
    }
}
