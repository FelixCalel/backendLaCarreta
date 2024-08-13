import { CustomError } from '../../errors/custom.error';
import { User } from '../../interfaces/iServices/iuser';

export class UserEntity {
  constructor(
    public id: number,
    public cxId: string,
    public roleId: number,
    public userName: string,
    public email: string,
    public password: string,
    public google: boolean,
    public microsoft: boolean,
    public isActive: boolean,
    public isValidated: boolean,
    public createdAt: Date = new Date(), // Asigna la fecha actual por defecto
    public updatedAt: Date = new Date(), // Asigna la fecha actual por defecto
    public role: string[],
    public contactInfo: string[],
    public orders: string[],
    public monthlySale: string[],
    public topSale: string[],
    public cateCreatedBy: string[],
    public descImgCreated: string[],
    public prodructCreated: string[],
    public AllPriceList: string[], 
    public userWithRoute: string[], 
    public createdOrderDetailBy: string[], 
    public img?: string,
  ) {}

  static fromObject(object: { [key: string]: User | any }) {
    const {
      id,
      _id,
      cxId,
      roleId,
      userName,
      email,
      password,
      google,
      microsoft,
      isActive,
      isValidated,
      createdAt = new Date(), // Asigna la fecha actual si no está presente
      updatedAt = new Date(), // Asigna la fecha actual si no está presente
      role,
      contactInfo,
      monthlySale,
      orders,
      topSale,
      AllPriceList,
      cateCreatedBy,
      descImgCreated,
      prodructCreated,
      userWithRoute,
      createdOrderDetailBy,
      img,
    }: User | any = object;

    if (!_id && !id) {
      throw CustomError.badRequest('Missing id');
    }
    if (!email) throw CustomError.badRequest('Missing email');
    if (isValidated === undefined) throw CustomError.badRequest('Missing validation');
    if (!password) throw CustomError.badRequest('Missing Password');
    if (!roleId) throw CustomError.badRequest('Missing role');

    return new UserEntity(
      id || _id,
      cxId,
      roleId,
      userName,
      email,
      password,
      google,
      microsoft,
      isActive,
      isValidated,
      createdAt,
      updatedAt,
      role,
      contactInfo,
      monthlySale,
      orders,
      topSale,
      AllPriceList,
      cateCreatedBy,
      descImgCreated,
      prodructCreated,
      userWithRoute,
      createdOrderDetailBy,
      img,
    );
  }
}
