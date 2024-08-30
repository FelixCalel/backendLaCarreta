export class CreateEmpresaDto {
  constructor(
      public nombre: string,
      public alias: string,
      public baseDatos: string,
      public ipBaseDatos: string,
      public estaActivo: boolean,
      public paisId: number,
      public nit?: string, 
      public creadoEl: Date = new Date(), 
      public actualizadoEl: Date = new Date()
  ) {}

  static create(props: { [key: string]: any }): [string?, CreateEmpresaDto?] {
      let errores: string[] = [];

      if (!props.nombre) errores.push('El nombre es obligatorio.');
      if (!props.alias) errores.push('El alias es obligatorio.');
      if (!props.baseDatos) errores.push('La base de datos es obligatoria.');
      if (!props.ipBaseDatos) errores.push('La IP de la base de datos es obligatoria.');
      if (!props.paisId) errores.push('El ID del país es obligatorio.');

      if (errores.length > 0) {
          return [errores.join(', '), undefined];
      }

      const { nombre, alias, baseDatos, ipBaseDatos, estaActivo, paisId, nit } = props;
      const creadoEl = new Date();
      const actualizadoEl = new Date();

      return [undefined, new CreateEmpresaDto(nombre, alias, baseDatos, ipBaseDatos, estaActivo, paisId, nit, creadoEl, actualizadoEl)];
  }

  toPlainObject() {
      return {
          nombre: this.nombre,
          alias: this.alias,
          nit: this.nit,
          baseDatos: this.baseDatos,
          ipBaseDatos: this.ipBaseDatos,
          estaActivo: this.estaActivo,
          creadoEl: this.creadoEl,
          actualizadoEl: this.actualizadoEl,
          paisId: this.paisId,
      };
  }
}
