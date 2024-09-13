import { Ciudad } from "./ciudad.entity";
import { Deudor } from "./deu.entity";
import { Ruta } from "./ruta.entity";

export class Tienda {
    id: number;
    nombre: string;
    descuento: number;
    estaActivo: boolean;
    usuarioCreadoPorId: number;
    usuarioActualizadoPorId?: number | null; 
    usuarioEliminadoPorId?: number | null;
    deudorId: number;
    ciudadId: number;
    rutaId: number;
    creadoEl: Date;
    actualizadoEl: Date;

    ciudad?: Ciudad;
    ruta?: Ruta;
    deu?: Deudor;

    nombreCiudad?: string;
    nombreRuta?: string;
    nombreDeu?: string;
    constructor({
        id,
        nombre,
        descuento,
        estaActivo,
        usuarioCreadoPorId,
        usuarioActualizadoPorId = null, 
        usuarioEliminadoPorId = null,  
        deudorId,
        ciudadId,
        rutaId,
        creadoEl,
        actualizadoEl,
        ciudad,
        ruta,
        nombreCiudad,
        nombreRuta,
        nombreDeu,
    }: Partial<Tienda>) {

        console.log('Validando campos:', { id, nombre, descuento, estaActivo, usuarioCreadoPorId, deudorId, ciudadId, rutaId, creadoEl, actualizadoEl });

        // Validación de campos obligatorios
        if (
            id === undefined || nombre === undefined || descuento === undefined || estaActivo === undefined || creadoEl === undefined
            || deudorId === undefined || actualizadoEl === undefined || usuarioCreadoPorId === undefined || ciudadId === undefined
            || rutaId === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.nombre = nombre;
        this.descuento = descuento;
        this.estaActivo = estaActivo;
        this.usuarioCreadoPorId = usuarioCreadoPorId;
        this.usuarioActualizadoPorId = usuarioActualizadoPorId;
        this.usuarioEliminadoPorId = usuarioEliminadoPorId;
        this.deudorId = deudorId;
        this.ciudadId = ciudadId;
        this.rutaId = rutaId;
        this.creadoEl = creadoEl;
        this.actualizadoEl = actualizadoEl;
        // this.ciudad = ciudad ? Ciudad.fromObject(ciudad) : undefined;  // Inicializar la ciudad si existe
        // this.ruta = ruta ? Ruta.fromObject(ruta) : undefined;
        this.nombreCiudad = nombreCiudad;
        this.nombreRuta = nombreRuta;
        this.nombreDeu = nombreDeu;
    }

    static fromObject(object: { [key: string]: any }): Tienda {
        console.log('Creando Tienda desde objeto:', object);
        (object as any).nombreCiudad = object.ciudad.nombre;
        (object as any).nombreRuta = object.ruta.nombre;
        (object as any).nombreDeu = object.deudor.nombre;
        const {
            id,
            nombre,
            descuento,
            estaActivo,
            usuarioCreadoPorId,
            usuarioActualizadoPorId,
            usuarioEliminadoPorId,
            deudorId,
            ciudadId,
            rutaId,
            creadoEl,
            actualizadoEl,
            ciudad,
            ruta,
            nombreCiudad,
            nombreRuta,
            nombreDeu
        } = object;

        return new Tienda({
            id,
            nombre,
            descuento,
            estaActivo,
            usuarioCreadoPorId,
            usuarioActualizadoPorId: usuarioActualizadoPorId ?? null,  // Aceptar null
            usuarioEliminadoPorId: usuarioEliminadoPorId ?? null,  // Aceptar null
            deudorId,
            ciudadId,
            rutaId,
            creadoEl,
            actualizadoEl,
            ciudad, 
            ruta,
            nombreCiudad,
            nombreRuta,
            nombreDeu
        });
    }
}
