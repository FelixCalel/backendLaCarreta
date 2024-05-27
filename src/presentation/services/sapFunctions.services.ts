import { consultaClientesAsync, consultaSociosNegocioPorFechas, listaCatalogoSap } from "../../config/soapCliente.adapter";
import { Cliente } from "../../domain/interfaces/clientes";


export class SapFunctions{

    public readonly clientes: Cliente []=[]

    public  async listarClientes(args: {}){
        console.log("ingreso listarClientes")
        
         const datos =  consultaClientesAsync(args);
         if(datos != null) {
            const objetos = JSON.parse(await datos);
            
        
            return objetos;
         }
    }

    

    public async  listarCatalogoSap() {

        console.log("Listar catalogo Sap ")
        const datos = listaCatalogoSap();
        console.log(datos);
      

        return datos;
    }

    public async sociosNegociosSp(args: {}) {
        console.log("Socios Negocios Rangos de fechas", args);
        
        try {
            // Suponiendo que consultaSociosNegocioPorFechas devuelve una Promesa
            const datos = await consultaSociosNegocioPorFechas(args);
            console.log("Datos recibidos", datos);
    
            // Verificar si la respuesta no está vacía
            if (datos) {
                const objetos = JSON.parse(datos);
                return objetos;
            } else {
                console.error("Respuesta vacía de consultaSociosNegocioPorFechas");
                return null;
            }
        } catch (error) {
            console.error("Error al realizar la solicitud:", error);
            return null;
        }
    }

   

}
