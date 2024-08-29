export class Pais {
    id: number;
    nombre: string;
    estaActivo: boolean; 
    creadoEl: Date;      
    actualizadoEl: Date; 
   
    constructor({ id, nombre, estaActivo, creadoEl, actualizadoEl }: Partial<Pais>) {
        if (id === undefined || nombre === undefined || estaActivo === undefined || creadoEl === undefined || actualizadoEl === undefined) {
            throw new Error("Faltan algunos campos requeridos");
        }
    
        this.id = id;
        this.nombre = nombre;
        this.estaActivo = estaActivo;
        this.creadoEl = creadoEl;
        this.actualizadoEl = actualizadoEl;
    }    
   
    static fromJson(json: Partial<Pais>): Pais {
        return new Pais(json);
    }
   
    public static fromObject(object: { [key: string]: any }): Pais {
        const {
            id,
            nombre,
            estaActivo,   
            creadoEl,     
            actualizadoEl 
        } = object;
   
        return new Pais({ id, nombre, estaActivo, creadoEl, actualizadoEl });
    }
}
