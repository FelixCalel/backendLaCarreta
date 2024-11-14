export class FindDeuByCorrelativoOrNombreDto {
    public readonly correlativo?: string;
    public readonly nombre?: string;

    private constructor(correlativo?: string, nombre?: string) {
        this.correlativo = correlativo;
        this.nombre = nombre;
    }

    // Validación y creación del DTO
    public static create(props: { correlativo?: string; nombre?: string }): [string?, FindDeuByCorrelativoOrNombreDto?] {
        const { correlativo, nombre } = props;

        // Al menos uno de los campos debe estar presente
        if (!correlativo && !nombre) {
            return ['Se requiere al menos el correlativo o el nombre para la búsqueda.', undefined];
        }

        // Validación adicional (si es necesaria)
        if (correlativo && typeof correlativo !== 'string') {
            return ['El correlativo debe ser un string.', undefined];
        }
        if (nombre && typeof nombre !== 'string') {
            return ['El nombre debe ser un string.', undefined];
        }

        return [undefined, new FindDeuByCorrelativoOrNombreDto(correlativo, nombre)];
    }
}
