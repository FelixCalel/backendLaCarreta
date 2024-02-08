import { writeFile } from 'fs';
import * as soap from 'soap';
import { envs } from './envs';



// URL del WSDL del servicio SOAP
const wsdlUrl = envs.WSDLURL.toString();

// Parámetros para la función querySAP

export async function consultaClientesAsync(args: {}) {
  try {
    // Crear el cliente SOAP basado en el WSDL
    const client = await soap.createClientAsync(wsdlUrl);

    // Realizar la llamada al servicio SOAP específico

    const result2 = await client.vpyConsultaItmesInventarioAsync(args);

    const result = await client.consultaClientesAsync(args);
    
    const datosSerializados = JSON.stringify(result[0]['consultaClientesResult'], null, 2);
    const datos = JSON.parse(datosSerializados);
    return datos;
  } catch (error) {
    // Modificación aquí: simplemente devolver el error como un objeto JSON
    return { error: { message: error } };
  }
}

export async function  listaCatalogoSap(){

  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const descripcion = client.describe();
    const catalogo = descripcion['ConsultaSAP']['ConsultaSAPSoap']

    
    return catalogo;

  } catch (err) {
    console.error(err);
    return { error: { message: err || 'Error desconocido' }};
  }


  

} 

export async function listarEmpresas(){
    try {
      const client = await soap.createClientAsync(wsdlUrl);
      const empresas = client.queryGetEmpresasAsync();
      //console.log(empresas);
    } catch (error) {
      
    }
}
