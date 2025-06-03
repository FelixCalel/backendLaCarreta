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

export async function consultaClientes() {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const result = await client.ConsultaSAPSoap.consultaClientes({ /* parámetros necesarios */ });
    return result;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err.message);
      return { error: { message: err.message } };
    } else {
      console.error("An unknown error occurred");
      return { error: { message: "An unknown error occurred" } };
    }
  }
}



export async function listaCatalogoSap() {

  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const descripcion = client.describe();
    const catalogo = descripcion['ConsultaSAP']['ConsultaSAPSoap']


    return catalogo;

  } catch (err) {
    console.error(err);
    return { error: { message: err || 'Error desconocido' } };
  }

}

export async function listarEmpresas() {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const empresas = client.queryGetEmpresasAsync();
    //console.log(empresas);
  } catch (error) {

  }
}



export async function consultaSociosNegocioPorFechas(args: {}) {
  try {

    const client = await soap.createClientAsync(wsdlUrl);

    const result = await client.consultaSociosNegocioPorFechasAsync(args);



    const datosSerializados = JSON.stringify(result[0]['consultaSociosNegocioPorFechasResult'], null, 2);
    const datos = JSON.parse(datosSerializados);

    return datos;

  } catch (error) {
    console.error(error);
    return { error: { message: error || 'Error desconocido' } };
  }


}

export async function priceListClient(args: object) {
  try {
    // Crear el cliente SOAP basado en el WSDL
    const client = await soap.createClientAsync(wsdlUrl);
    // Realizar la llamada al servicio SOAP específico
    const result = await client.vpyConsultaPriceListsAsync(args);

    const dataSeralize = JSON.stringify(
      result[0]['vpyConsultaPriceListsResult'],
      null,
      2,
    ); //are the space to return the data
    const data = JSON.parse(dataSeralize);
    return data;
  } catch (error) {
    return {
      error: `THIS ERROR IS IN CONFIG PriceList ${error}`,
      //  error: { message: error }
    };
  }
}

export async function priceByListClient(args: object) {
  try {
    // Create the SOAP client based on the WSDL
    const client = await soap.createClientAsync(wsdlUrl);
    // Make the call to the specific SOAP service
    const result = await client.vpyConsultaPreciosxListaAsync(args);

    const dataSeralize = JSON.stringify(
      result[0]['vpyConsultaPreciosxListaResult'],
      null,
      2,
    ); //are the space to return the data
    const data = JSON.parse(dataSeralize);

    return data

  } catch (error) {
    return {
      error: `THIS ERROR IS IN CONFIG Price by list ${error}`,
    };
  }

}

export async function ItemsResultClient(args: object) {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const dataRuslt = await client.vpyStockAsync(args);

    const dataSeralize = JSON.stringify(
      dataRuslt[0]['vpyStockResult'],
      null,
      2,
    );
    const data = JSON.parse(dataSeralize);
    return data;
  } catch (error) {
    return {
      error: `THIS ERROR IS IN CONFIG VPY ${error}`,
    };
  }
}

export async function enviarPedidoAsync(args: object) {
  try {
    const client = await soap.createClientAsync(wsdlUrl);

    const result = await client.vpyEnviarPedidoAsync(args);

    const data = JSON.parse(
      JSON.stringify(result[0]['vpyEnviarPedidoResult'], null, 2)
    );
    return data;
  } catch (error) {
    return { error: { message: error instanceof Error ? error.message : error } };
  }
}
