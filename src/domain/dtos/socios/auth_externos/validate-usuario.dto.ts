import { regularExps } from "../../../../config";



export class ValidateUsuarioDto {

constructor(
    public id: number,
    public readonly correo_electronico: string,
    public  update_at: Date,
    public  estado: boolean,
    public  correo_validado: boolean
){}


static validarAlta( object: { [key:string]: any}): [string?, ValidateUsuarioDto?]  {

    const  {id,correo_electronico,estado, update_at,correo_validado} = object
    if(!correo_electronico) return ['Debe ingrsar un correo electornico'];
    if( !regularExps.email.test(correo_electronico)) return ['El correo electrónico no es correcto.'];
    let newUpdateAt = new Date();
    object.update_at = newUpdateAt;
    object.estado = true

    return [undefined,new ValidateUsuarioDto(id,correo_electronico,estado,update_at,correo_validado)];
}

}