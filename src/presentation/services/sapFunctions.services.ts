import { consultaClientesAsync, consultaSociosNegocioPorFechas, listaCatalogoSap } from "../../config/soapCliente.adapter";
import { Cliente } from "../../domain/interfaces/clientes";


export class SapFunctions{

    public readonly clientes: Cliente []=[]

    public  async listarClientes(args: {}){
        console.log("ingreso listarClientes")
        
         const datos =  consultaClientesAsync(args);
         const objetos = JSON.parse(await datos);
        
       
        return objetos;
    }

    

    public async  listarCatalogoSap() {

        console.log("Listar catalogo Sap ")
        const datos = listaCatalogoSap();
        console.log(datos);
      

        return datos;
    }

    public async sociosNegociosSp(args: {}){
        console.log("Socios Negocios Rangos de fechas", args)
        const datos = consultaSociosNegocioPorFechas(args);
        console.log(datos);
        const objetos = JSON.parse(await datos);
        
       
        return objetos;
        
    }

   

}
