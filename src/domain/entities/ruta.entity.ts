<<<<<<< HEAD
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
=======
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
>>>>>>> recuperar-cambios
        creadoEl, 
        actualizadoEl 
    }: Partial<Ruta>) {

<<<<<<< HEAD
        console.log('Validando campos:', { id, nombre, estaActivo, usuarioId, creadoEl, actualizadoEl });

        // Validación de campos obligatorios
        if (
            id === undefined || nombre === undefined || estaActivo === undefined || creadoEl === undefined
            || usuarioId === undefined || actualizadoEl === undefined
=======
        console.log('Validando campos:', { id, nombre, estaActivo, creadoEl, actualizadoEl });

        // Validación de campos obligatorios
        if (
            id === undefined || 
            nombre === undefined || 
            estaActivo === undefined || 
            creadoEl === undefined || 
            actualizadoEl === undefined
>>>>>>> recuperar-cambios
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.nombre = nombre;
<<<<<<< HEAD
        this.estaActivo = estaActivo;
        this.usuarioId = usuarioId;
        this.creadoEl = creadoEl;
        this.actualizadoEl = actualizadoEl;
=======
        this.paisId = paisId!;
        this.estaActivo = estaActivo;
        this.creadoEl = creadoEl;
        this.actualizadoEl = actualizadoEl;
        this.nombrePais = nombrePais;
>>>>>>> recuperar-cambios
    }

    static fromObject(object: { [key: string]: any }): Ruta {
        console.log('Creando Ruta desde objeto:', object);
<<<<<<< HEAD
        
        const { 
            id, 
            nombre, 
            estaActivo, 
            usuarioId, 
            creadoEl, 
            actualizadoEl 
=======
        (object as any).nombrePais = object.pais?.nombre;
        
        const { 
            id, 
            nombre,
            paisId, 
            estaActivo, 
            creadoEl, 
            actualizadoEl,
            nombrePais 
>>>>>>> recuperar-cambios
        } = object;

        return new Ruta({ 
            id, 
<<<<<<< HEAD
            nombre, 
            estaActivo, 
            usuarioId, 
            creadoEl, 
            actualizadoEl 
=======
            nombre,
            paisId,
            estaActivo, 
            creadoEl, 
            actualizadoEl,
            nombrePais 
>>>>>>> recuperar-cambios
        });
    }
}
