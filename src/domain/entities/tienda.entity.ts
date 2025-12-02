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
    paisId?: number;
    rutaId: number;
    zona: string;
    creadoEl: Date;
    actualizadoEl: Date;

    nombreCiudad?: string;
    nombreRuta?: string;
    nombreDeu?: string;
    nombreCorrelativo?: string;
    //empresaId?: number;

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
        paisId,
        rutaId,
        zona,
        creadoEl,
        actualizadoEl,
        nombreCiudad,
        nombreRuta,
        nombreDeu,
        nombreCorrelativo,
        //empresaId, // Nuevo campo opcional
    }: Partial<Tienda>) {

        //console.log('Validando campos:', { id, nombre, descuento, estaActivo, usuarioCreadoPorId, deudorId, ciudadId, rutaId, zona, creadoEl, actualizadoEl });

        if (
            id === undefined || nombre === undefined || descuento === undefined || estaActivo === undefined || creadoEl === undefined
            || deudorId === undefined || actualizadoEl === undefined || usuarioCreadoPorId === undefined || ciudadId === undefined
            || rutaId === undefined || zona === undefined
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
        this.paisId = paisId;
        this.rutaId = rutaId;
        this.zona = zona;
        this.creadoEl = creadoEl;
        this.actualizadoEl = actualizadoEl;
        this.nombreCiudad = nombreCiudad;
        this.nombreRuta = nombreRuta;
        this.nombreDeu = nombreDeu;
        this.nombreCorrelativo = nombreCorrelativo;
        //this.empresaId = empresaId;
    }

    static fromObject(object: { [key: string]: any }): Tienda {
        //console.log('Creando Tienda desde objeto:', object);
        (object as any).nombreCiudad = object.ciudad?.nombre;
        (object as any).nombreRuta = object.ruta?.nombre;
        (object as any).zona = object.zona;
        (object as any).nombreDeu = object.deudor?.nombre;
        (object as any).nombreCorrelativo = object.deudor?.correlativo;

        const empresaId = object.ciudad?.pais?.empresas?.[0]?.id || null;
        const paisId = object.ciudad?.paisId || object.ciudad?.pais?.id;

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
            zona,
            creadoEl,
            actualizadoEl,
            nombreCiudad,
            nombreRuta,
            nombreDeu,
            nombreCorrelativo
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
            paisId,
            rutaId,
            zona,
            creadoEl,
            actualizadoEl,
            nombreCiudad,
            nombreRuta,
            nombreDeu,
            nombreCorrelativo,
            //empresaId, // Asignar empresaId desde la relación
        });
    }
}
