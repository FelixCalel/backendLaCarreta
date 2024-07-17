export class ActualizarSocioDto {


constructor(

      public id: number,
      public nit: string,
      public nombre_alias: string,
      public razon_social: string,
      public correo_electronico: string,
      public direccion_fisica: string,
      public telefono: string,
      public telefono_empresa: string,
      public direccion_entrega: string,
      public correlativo: string,
      public conf_country_id: number,
      public conf_depatamento_id: number,
      public conf_municipio_id: number,
      public conf_comunidad_id: number,
      public com_vendedor_id: number,
      public com_plazo_credito_id: number,
      public com_lista_precio_id: number,
      public com_puesto_id: number,
      public empresa_id: number,
      public estado: boolean,
      public tipo_cliente_id: number,
      public geopocision: string,
      public vendedor_cod_sap: number,
      public dpi: string,
    public nombre_cheque: string,
    public nombre_transferencia: string,
    public nombre_solicitante: string,
    public numero_cuenta: string,
    public origen: string,
    public tipo_socio_id: number

){

}

get values(){

    const returnObj: {[key: string]:any} ={}
    console.log('---->')
    console.log(this)
        if(this.id) returnObj.id = this.id;
        if(this.nit) returnObj.nit = this.nit;
        if(this.nombre_alias) returnObj.nombre_alias = this.nombre_alias;
        if(this.razon_social) returnObj.razon_social = this.razon_social;
        if(this.correo_electronico) returnObj.correo_electronico = this.correo_electronico;
        if(this.direccion_entrega) returnObj.direccion_entrega = this.direccion_entrega;
        if(this.direccion_fisica) returnObj.direccion_fisica = this.direccion_fisica;
        if(this.correlativo) returnObj.correlativo = this.correlativo;
        if(this.conf_country_id) returnObj.conf_country_id = this.conf_country_id;
        if(this.conf_depatamento_id) returnObj.conf_depatamento_id = this.conf_depatamento_id;
        if(this.conf_municipio_id) returnObj.conf_municipio_id = this.conf_municipio_id;
        if(this.conf_comunidad_id) returnObj.conf_comunidad_id = this.conf_comunidad_id;
        if(this.com_vendedor_id) returnObj.com_vendedor_id = this.com_vendedor_id;
        if(this.com_plazo_credito_id) returnObj.com_plazo_credito_id = this.com_plazo_credito_id;
        if(this.com_lista_precio_id) returnObj.com_lista_precio_id = this.com_lista_precio_id;
        if(this.com_puesto_id) returnObj.com_puesto_id = this.com_puesto_id;
        if(this.empresa_id) returnObj.empresa_id = this.empresa_id;
        if(this.estado) returnObj.estado = this.estado;
        if(this.tipo_cliente_id) returnObj.tipo_cliente_id = this.tipo_cliente_id;
        if(this.geopocision) returnObj.geopocision = this.geopocision;
        if(this.vendedor_cod_sap) returnObj.vendedor_cod_sap = this.vendedor_cod_sap;
  
      console.log(returnObj);
    return returnObj;
}


static create (props: {[key:string]: any }): [string?, ActualizarSocioDto?]{

 const {
        id,nit,nombre_alias,razon_social,correo_electronico,direccion_fisica,
        direccion_entrega,telefono,telefono_empresa,correlativo,conf_country_id, conf_depatamento_id,
        conf_municipio_id,conf_comunidad_id, com_vendedor_id,com_plazo_credito_id,com_lista_precio_id,
        com_puesto_id,empresa_id,estado,tipo_cliente_id,geopocision,vendedor_cod_sap,  dpi,
        nombre_cheque,
        nombre_solicitante,
        nombre_transferencia,
        numero_cuenta,
        origen,
        tipo_socio_id 
 } = props
 let newUpdateAt = new Date();
 props.update_at = newUpdateAt;

 console.log(props);

 if(!id || isNaN( Number(id))){
     return ['id no  es un numero valido.']
 }

 return [undefined, new ActualizarSocioDto(id,nit,nombre_alias,razon_social,correo_electronico,direccion_fisica,
    direccion_entrega,telefono,telefono_empresa,correlativo,conf_country_id, conf_depatamento_id,
    conf_municipio_id,conf_comunidad_id, com_vendedor_id,com_plazo_credito_id,com_lista_precio_id,
    com_puesto_id,empresa_id,estado,tipo_cliente_id,geopocision,vendedor_cod_sap,  dpi,
    nombre_cheque,
    nombre_solicitante,
    nombre_transferencia,
    numero_cuenta,
    origen,
    tipo_socio_id )]
}

}