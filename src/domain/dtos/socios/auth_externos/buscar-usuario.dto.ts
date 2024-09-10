import { regularExps } from "../../../../config/fnc_regular_expresiones";

export class BuscarUsuariosDto {
    constructor(
        public nombre: string,
        public apellido: string,
        public correo: string,
        public telefono: number,
        public estaActivo: boolean = true,
        public page: number = 1,            // Página actual para la paginación
        public limit: number = 10,           // Límite de resultados por página
        public creadoEl?: Date,             // Fecha de creación (opcional)
        public actualizadoEl?: Date         // Fecha de última actualización (opcional)
    ) {}

    static crear(object: { [key: string]: any }): [string?, BuscarUsuariosDto?] {
        const {
            nombre,
            apellido,
            correo,
            telefono,
            estaActivo = true,
            page = 1,
            limit = 10,
            creadoEl,
            actualizadoEl
        } = object;

        // Validación opcional del correo electrónico, si se proporciona
        if (correo && !regularExps.email.test(correo)) {
            return ['El correo electrónico no es correcto'];
        }

        // Validar que page y limit sean números positivos
        if (page <= 0) return ['El número de página debe ser mayor a 0'];
        if (limit <= 0) return ['El límite de resultados debe ser mayor a 0'];

        // Validar que si se pasan las fechas, sean objetos de tipo Date
        if (creadoEl && isNaN(Date.parse(creadoEl))) {
            return ['La fecha de creación no es válida'];
        }

        if (actualizadoEl && isNaN(Date.parse(actualizadoEl))) {
            return ['La fecha de actualización no es válida'];
        }

        return [undefined, new BuscarUsuariosDto(
            nombre,
            apellido,
            correo,
            telefono,
            estaActivo,
            page,
            limit,
            creadoEl ? new Date(creadoEl) : undefined,
            actualizadoEl ? new Date(actualizadoEl) : undefined
        )];
    }
}
