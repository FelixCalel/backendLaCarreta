export class Ruta {
    id: number;
    nombre: string;
    estaActivo: boolean;
    usuarioId: number;
    creadoEl: Date;
    actualizadoEl: Date;

    constructor({ 
        id, 
        nombre, 
        estaActivo, 
        usuarioId, 
        creadoEl, 
        actualizadoEl 
    }: Partial<Ruta>) {

        console.log('Validando campos:', { id, nombre, estaActivo, usuarioId, creadoEl, actualizadoEl });

        // Validación de campos obligatorios
        if (
            id === undefined || nombre === undefined || estaActivo === undefined || creadoEl === undefined
            || usuarioId === undefined || actualizadoEl === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.nombre = nombre;
        this.estaActivo = estaActivo;
        this.usuarioId = usuarioId;
        this.creadoEl = creadoEl;
        this.actualizadoEl = actualizadoEl;
    }

    static fromObject(object: { [key: string]: any }): Ruta {
        console.log('Creando Ruta desde objeto:', object);
        
        const { 
            id, 
            nombre, 
            estaActivo, 
            usuarioId, 
            creadoEl, 
            actualizadoEl 
        } = object;

        return new Ruta({ 
            id, 
            nombre, 
            estaActivo, 
            usuarioId, 
            creadoEl, 
            actualizadoEl 
        });
    }
}
