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

    // Nuevos campos opcionales
    nombreCiudad?: string;
    nombreRuta?: string;
    nombreDeu?: string;
    nombreCorrelativo?: string;
    empresaId?: number; // Campo opcional para la relación con empresa
    zona?: string; // Nuevo campo para la zona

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
        nombreCiudad,
        nombreRuta,
        nombreDeu,
        nombreCorrelativo,
        empresaId, // Nuevo campo opcional
        zona // Nuevo campo para la zona
    }: Partial<Tienda>) {

        console.log('Validando campos:', { id, nombre, descuento, estaActivo, usuarioCreadoPorId, deudorId, ciudadId, rutaId, creadoEl, actualizadoEl });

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
        this.nombreCiudad = nombreCiudad;
        this.nombreRuta = nombreRuta;
        this.nombreDeu = nombreDeu;
        this.nombreCorrelativo = nombreCorrelativo;
        this.empresaId = empresaId; // Asignar empresaId opcionalmente
        this.zona = zona; // Asignar zona opcionalmente
    }

    static fromObject(object: { [key: string]: any }): Tienda {
        console.log('Creando Tienda desde objeto:', object);
        (object as any).nombreCiudad = object.ciudad?.nombre;
        (object as any).nombreRuta = object.ruta?.nombre;
        (object as any).nombreDeu = object.deudor?.nombre;
        (object as any).nombreCorrelativo = object.deudor?.correlativo;
        
        // Aquí obtenemos el empresaId de la ciudad, que está vinculada al país y la empresa
        const empresaId = object.ciudad?.pais?.empresas?.[0]?.id || null; // Manejar si no existe la relación correctamente
        const zona = object.zona || null; // Obtener zona del objeto si existe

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
            rutaId,
            creadoEl,
            actualizadoEl,
            nombreCiudad,
            nombreRuta,
            nombreDeu,
            nombreCorrelativo,
            empresaId, // Asignar empresaId desde la relación
            zona // Asignar zona desde el objeto
        });
    }
}
