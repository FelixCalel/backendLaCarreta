import { writeFile } from 'fs';
import * as soap from 'soap';
import { envs } from './envs';


const wsdlUrl = envs.WSDLURL.toString();

export async function consultaClientesAsync(args: {}) {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const result2 = await client.vpyConsultaItmesInventarioAsync(args);

    const result = await client.consultaClientesAsync(args);

    const datosSerializados = JSON.stringify(result[0]['consultaClientesResult'], null, 2);
    const datos = JSON.parse(datosSerializados);
    return datos;
  } catch (error) {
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
    const client = await soap.createClientAsync(wsdlUrl);
    const result = await client.vpyConsultaPriceListsAsync(args);

    const dataSeralize = JSON.stringify(
      result[0]['vpyConsultaPriceListsResult'],
      null,
      2,
    );
    const data = JSON.parse(dataSeralize);
    return data;
  } catch (error) {
    return {
      error: `THIS ERROR IS IN CONFIG PriceList ${error}`,
    };
  }
}

export async function priceByListClient(args: object) {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const result = await client.vpyConsultaPreciosxListaAsync(args);

    const dataSeralize = JSON.stringify(
      result[0]['vpyConsultaPreciosxListaResult'],
      null,
      2,
    );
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

export interface CrearOrdenArgs {
  dbsap: string
  ipsap: string
  moneda: string
  cardcode: string
  U_FacNom: string
  U_SubCliente: string
  nit: string
  fechaEntrega: string
  comentarios: string
  detalles: string
}
export async function crearOrdenVentaAdapter(a: CrearOrdenArgs): Promise<string> {
  const client = await soap.createClientAsync(wsdlUrl, { escapeXML: false })
  const [resp] = await client.crear_orden_ventaAsync({
    ...a,
    detalles: `<![CDATA[${a.detalles}]]>`
  })
  return (resp as any).crear_orden_ventaResult
}


// const WSDL = 'http://10.111.110.10:8080/ConsultaSAP.asmx?WSDL';

// (async () => {
//   const c = await soap.createClientAsync(WSDL, { escapeXML: false });

//   const payload = {
//     dbsap: 'WPruebas_PY',
//     ipsap: 'SAP-TEM',
//     moneda: 'QTZ',
//     cardcode: 'DEU-0260',
//     fechaEntrega: '2025-06-30',
//     comentarios: 'PRUEBA AISLADA',
//     detalles: '[{"itemcode":"300.045.026","cantidad":1,"precio":10}]'
//   };

//   c.on('request', xml => console.log('\n===== XML ENVIADO =====\n' + xml + '\n=======================\n'));

//   const [r] = await c.crear_orden_ventaAsync(payload);
//   console.log('\n========= RESPUESTA =========\n', r.crear_orden_ventaResult, '\n=============================\n');
// })();