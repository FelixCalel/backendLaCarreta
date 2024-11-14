export class UpdateDeuDto {
  constructor(
      public readonly id: number,
      public readonly correlativo?: string,
      public readonly nit?: string,
      public readonly name?: string,
      public readonly address?: string,
      public readonly phoneNumber?: number,
      public readonly email?: string,
      public readonly deliveryAddress?: string,
      public readonly creditTerm?: number,
      public readonly companyId?: number,
  ) {}

  static create(props: { [key: string]: any }): [string?, UpdateDeuDto?] {
      const {
          id,
          correlativo,
          nit,
          name,
          address,
          phoneNumber,
          email,
          deliveryAddress,
          creditTerm,
          companyId,
      } = props;

      if (!id || isNaN(Number(id))) return ['El ID no es un número válido', undefined];

      return [
          undefined,
          new UpdateDeuDto(
              id,
              correlativo,
              nit,
              name,
              address,
              phoneNumber,
              email,
              deliveryAddress,
              creditTerm,
              companyId
          ),
      ];
  }
}
