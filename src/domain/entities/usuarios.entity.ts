export class Usuario {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  contrasena: string;
  creadoEl: Date;
  actualizadoEl: Date;
  paisId: number;
  telefono: number;
  firebase_uid: string;
  estaActivo: boolean;
  estaValidado: boolean;

  nombrePais?: string;
  
  constructor({
      id,
      nombre,
      apellido,
      correo,
      contrasena,
      telefono,
      firebase_uid,
      estaActivo = true,
      estaValidado = false,
      paisId,
      nombrePais
  }: Partial<Usuario>) {
      this.id = id!;
      this.nombre = nombre!;
      this.apellido = apellido!;
      this.correo = correo!;
      this.contrasena = contrasena!;
      this.creadoEl = new Date(); 
      this.actualizadoEl = new Date();
      this.telefono = telefono!;
      this.firebase_uid = firebase_uid!;
      this.estaActivo = estaActivo!;
      this.estaValidado = estaValidado!;
      this.paisId = paisId!;
      this.nombrePais = nombrePais;
  }

  static fromJson(json: Partial<Usuario>): Usuario {
      return new Usuario(json);
  }

  public static fromObject(object: { [key: string]: any }): Usuario {
    (object as any).nombrePais = object.pais.nombre;
    const {
          id,
          nombre,
          apellido,
          correo,
          contrasena,
          telefono,
          firebase_uid,
          estaActivo,
          estaValidado,
          paisId,
          nombrePais
      } = object;

      return new Usuario({
          id,
          nombre,
          apellido,
          correo,
          contrasena,
          telefono,
          firebase_uid,
          estaActivo,
          estaValidado,
          paisId,
          nombrePais
      });
  }
}
