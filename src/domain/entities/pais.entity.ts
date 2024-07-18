export class Pais {
    id: number;
    nombre: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
   
    constructor({ id, nombre, isActive, createdAt, updatedAt }: Partial<Pais>) {
        if (id === undefined || nombre === undefined || isActive === undefined || createdAt === undefined || updatedAt === undefined) {
            throw new Error("Faltan algunos campos requeridos");
        }
    
        this.id = id;
        this.nombre = nombre;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }    
   
    static fromJson(json: Partial<Pais>): Pais {
        return new Pais(json);
    }
   
    public static fromObject(object: { [key: string]: any }): Pais {
        const {
            id,
            nombre,
            isActive,
            createdAt,
            updatedAt
        } = object;
   
        return new Pais({ id, nombre,  isActive, createdAt, updatedAt });
    }
}
