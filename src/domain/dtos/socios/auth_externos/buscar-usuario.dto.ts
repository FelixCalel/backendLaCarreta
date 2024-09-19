import { regularExps } from "../../../../config/fnc_regular_expresiones";

export class BuscarUsuariosDto {
    constructor(
        public nombre: string,
        public apellido: string,
        public correo: string,
        public telefono: number,
        public estaActivo: boolean = true,
        public correoValidado: boolean = false,  
        public paisId: number,
        public page: number = 1,                 
        public limit: number = 10,               
        public creadoEl?: Date,                  
        public actualizadoEl?: Date              
    ) {}

    static crear(object: { [key: string]: any }): [string?, BuscarUsuariosDto?] {
        const {
            nombre,
            apellido,
            correo,
            telefono,
            estaActivo = true,
            correoValidado = false, 
            paisId,
            page = 1,
            limit = 10,
            creadoEl,
            actualizadoEl
        } = object;

        // Validaciones
        if (correo && !regularExps.email.test(correo)) {
            return ['El correo electrónico no es correcto'];
        }

        if (page <= 0) return ['El número de página debe ser mayor a 0'];
        if (limit <= 0) return ['El límite de resultados debe ser mayor a 0'];

        // Validación para telefono solo si se proporciona
        if (telefono && isNaN(telefono)) {
            return ['El teléfono debe ser un número válido'];
        }

        // Validación para paisId solo si se proporciona
        if (paisId && isNaN(paisId)) {
            return ['El ID de país debe ser un número válido'];
        }

        // Validación de fechas
        if (creadoEl && isNaN(Date.parse(creadoEl))) {
            return ['La fecha de creación no es válida'];
        }

        if (actualizadoEl && isNaN(Date.parse(actualizadoEl))) {
            return ['La fecha de actualización no es válida'];
        }

        // Creación del DTO con valores válidos
        return [undefined, new BuscarUsuariosDto(
            nombre,
            apellido,
            correo,
            telefono,
            estaActivo,
            correoValidado,         
            paisId,                  
            page,
            limit,
            creadoEl ? new Date(creadoEl) : undefined,
            actualizadoEl ? new Date(actualizadoEl) : undefined
        )];
    }
}
