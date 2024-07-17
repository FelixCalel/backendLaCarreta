
export class CrearSocioDto {


private  constructor(
  //  public id: number,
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
    public conf_omunidad_id: number,
    public com_vendedor_id: number,
    public com_plazo_credito_id: number,
    public com_lista_precio_id: number,
    public com_puesto_id: number,
    public empresa_id: number,
    public estado: boolean,
    public tipo_cliente_id: number,
    public geopocision: string,
    public vendedor_cod_sap: number,
    public sync: boolean,
    public created_at: Date,
    public update_at: Date,
    public updatedById: number, 
    public createdById: number,
    public dpi: string,
    public nombre_cheque: string,
    public nombre_transferencia: string,
    public nombre_solicitante: string,
    public numero_cuenta: string,
    public origen: string,
    public tipo_socios_id: number
){ }

static create(props: {[key: string]: any } ): [string?,CrearSocioDto?]{

    props.sync = false
    console.log(props)
    // Lista para acumular mensajes de error de validación
    let errores: string[] = [];
    
     // Validación: Verificar si el correo electrónico está vacío
     if (!props.correo_electronico) {
        errores.push('El correo electrónico es obligatorio.');
    }

     // Validación: Verificar si el correo electrónico tiene un formato válido
     const regexCorreo = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
     if (props.correo_electronico && !regexCorreo.test(props.correo_electronico)) {
         errores.push('El correo electrónico no es válido.');
     }

      // Validación: Verificar si el NIT está vacío
      if (!props.nit) {
        errores.push('El NIT es obligatorio.');
    }

    // Agrega aquí más validaciones según sea necesario...

        // Verificar si hubo errores de validación
        if (errores.length > 0) {
            // Retornar el primer error encontrado y null en lugar del DTO
            return [errores.join(', '), undefined];
        }


    const {
     //    id ,
         nit ,
         nombre_alias ,
         razon_social ,
         correo_electronico ,
         direccion_fisica ,
         telefono ,
         telefono_empresa ,
         direccion_entrega ,
         correlativo ,
         conf_country_id ,
         conf_depatamento_id ,
         conf_municipio_id ,
         conf_omunidad_id ,
         com_vendedor_id ,
         com_plazo_credito_id ,
         com_lista_precio_id ,
         com_puesto_id ,
         empresa_id ,
         estado ,
         tipo_cliente_id ,
         geopocision ,
         vendedor_cod_sap ,
         sync ,
         created_at ,
         update_at,
         createdById , 
         updatedById ,
         dpi,
         nombre_cheque,
         nombre_solicitante,
         nombre_transferencia,
         numero_cuenta,
         origen,
         tipo_socios_id 
        } = props

         // console.log(props);
        /** Se valida los campos requeridos  */
       
      

        return ['SUCCESS', new CrearSocioDto(
        //    id ,
            nit ,
            nombre_alias ,
            razon_social ,
            correo_electronico ,
            direccion_fisica ,
            telefono ,
            telefono_empresa ,
            direccion_entrega ,
            correlativo ,
            conf_country_id ,
            conf_depatamento_id ,
            conf_municipio_id ,
            conf_omunidad_id ,
            com_vendedor_id ,
            com_plazo_credito_id ,
            com_lista_precio_id ,
            com_puesto_id ,
            empresa_id ,
            estado ,
            tipo_cliente_id ,
            geopocision ,
            vendedor_cod_sap ,
            sync ,
            created_at ,
            update_at ,
            createdById , 
            updatedById ,
            dpi,
            nombre_cheque,
            nombre_solicitante,
            nombre_transferencia,
            numero_cuenta,
            origen,
            tipo_socios_id 

        )]
    }

}