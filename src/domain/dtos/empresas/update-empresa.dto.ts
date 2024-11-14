export class UpdateEmpresaDto {
    constructor(
      public id: number,
      public nombre?: string,
      public alias?: string,
      public nit?: string,
      public baseDatos?: string,
      public ipBaseDatos?: string,
      public estaActivo?: boolean,
      public creadoEl?: Date,
      public actualizadoEl?: Date,
      public paisId?: number
    ) {}
  
    get values() {
      const returnObj: { [key: string]: any } = {};
      if (this.id) returnObj.id = this.id;
      if (this.nombre) returnObj.nombre = this.nombre;
      if (this.alias) returnObj.alias = this.alias;
      if (this.nit) returnObj.nit = this.nit;
      if (this.baseDatos) returnObj.baseDatos = this.baseDatos;
      if (this.ipBaseDatos) returnObj.ipBaseDatos = this.ipBaseDatos;
      if (this.estaActivo !== undefined) returnObj.estaActivo = this.estaActivo;
      if (this.creadoEl) returnObj.creadoEl = this.creadoEl;
      if (this.actualizadoEl) returnObj.actualizadoEl = this.actualizadoEl;
      if (this.paisId) returnObj.paisId = this.paisId;
  
      return returnObj;
    }
  
    static create(props: { [key: string]: any }): [string?, UpdateEmpresaDto?] {
      const { id, nombre, alias, nit, baseDatos, ipBaseDatos, estaActivo, paisId, creadoEl, actualizadoEl } = props;
  
      let newUpdatedAt = new Date();
      props.actualizadoEl = newUpdatedAt;
  
      if (!id || isNaN(Number(id))) {
        return ['id no es un número válido.'];
      }
  
      return [undefined, new UpdateEmpresaDto(id, nombre, alias, nit, baseDatos, ipBaseDatos, estaActivo, creadoEl, actualizadoEl, paisId)];
    }
  }
  