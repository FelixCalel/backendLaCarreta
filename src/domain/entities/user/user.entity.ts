import { CustomError } from '../../errors/custom.error';
import { User } from '../../interfaces/iServices/iuser';
 
export class UserEntity {
  constructor(
    public id: string,
    public nombre: string,
    public apellido: string,
    public correo: string,
    public contrasena: string,
    public firebase_uid: number,
    public creadoEl: Date = new Date(),
    public actualizadoEl: Date = new Date(),
    public estaActivo: boolean = true,
    public estaValidado: boolean = false,
  ) {}
 
  static fromObject(object: { [key: string]: User | any }) {
    const {
      id,
      nombre,
      apellido,
      correo,
      contrasena,
      firebase_uid,
      creadoEl = new Date(),
      actualizadoEl = new Date(),
      estaActivo = true,
      estaValidado = false,
    }: User | any = object;
 
    if (!id) {
      throw CustomError.badRequest('Falta el id');
    }
    if (!correo) throw CustomError.badRequest('Falta el correo electrónico');
    if (estaValidado === undefined) throw CustomError.badRequest('Falta la validación');
    if (!contrasena) throw CustomError.badRequest('Falta la contraseña');
    if (firebase_uid === undefined) throw CustomError.badRequest('Falta el firebase_uid');
 
    return new UserEntity(
      id,
      nombre,
      apellido,
      correo,
      contrasena,
      firebase_uid,
      creadoEl,
      actualizadoEl,
      estaActivo,
      estaValidado,
    );
  }
}
 