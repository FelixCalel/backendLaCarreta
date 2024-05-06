export class Empresa{
 id: Number;
 nombre: String;
 dbsap: String;
 ipsap: String;
 activo: Boolean;
 created_at: Date;
 update_at: Date;

 constructor({ id,nombre, dbsap,ipsap,activo,created_at,update_at}: Partial<Empresa>){
    this.id = id!,
    this.nombre = nombre!,
    this.dbsap = dbsap!,
    this.ipsap = ipsap!,
    this.activo = activo!,
    this.created_at = created_at!,
    this.update_at = update_at!
 }

 static fromJson(json: Partial<Empresa>): Empresa {
    return new Empresa(json);
  }

  public static fromObject( object: {[ key: string] : any}){
    const {
        id,
        nombre,
        dbsap,
        ipsap,
        activo,
        created_at,
        update_at
    } = object;

    return new Empresa( { id, nombre,dbsap,ipsap,activo,created_at,update_at});

  }







}