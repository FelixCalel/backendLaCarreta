export class FindOneMuestreoDto {
  constructor(public readonly id: number) { }

  static findOne(props: { [k: string]: any }): [string?, FindOneMuestreoDto?] {
    const { id } = props;
    if (id === undefined) return ['El id es requerido'];
    if (isNaN(Number(id))) return ['El id debe ser numérico'];
    return [undefined, new FindOneMuestreoDto(Number(id))];
  }
}
