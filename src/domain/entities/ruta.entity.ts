import { Pais } from "./pais.entity";

export class Ruta {
    id: number;
    nombre: string;
    paisId: number;
    estaActivo: boolean;
    creadoEl: Date;
    actualizadoEl: Date;

    pais?: Pais;
    nombrePais?: string;

    constructor({ 
        id, 
        nombre,
        paisId, 
        estaActivo, 
        nombrePais, 
        creadoEl, 
        actualizadoEl 
    }: Partial<Ruta>) {

        console.log('Validando campos:', { id, nombre, estaActivo, creadoEl, actualizadoEl });

        // Validación de campos obligatorios
        if (
            id === undefined || 
            nombre === undefined || 
            estaActivo === undefined || 
            creadoEl === undefined || 
            actualizadoEl === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.nombre = nombre;
        this.paisId = paisId!;
        this.estaActivo = estaActivo;
        this.creadoEl = creadoEl;
        this.actualizadoEl = actualizadoEl;
        this.nombrePais = nombrePais;
    }

    static fromObject(object: { [key: string]: any }): Ruta {
        console.log('Creando Ruta desde objeto:', object);
        (object as any).nombrePais = object.pais?.nombre;
        
        const { 
            id, 
            nombre,
            paisId, 
            estaActivo, 
            creadoEl, 
            actualizadoEl,
            nombrePais 
        } = object;

        return new Ruta({ 
            id, 
            nombre,
            paisId,
            estaActivo, 
            creadoEl, 
            actualizadoEl,
            nombrePais 
        });
    }
}
