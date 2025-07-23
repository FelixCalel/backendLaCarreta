import * as soap from 'soap';
import { envs } from './envs';
import { ListaMaterialesRow } from '../domain/interfaces/iServices/iItems';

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



export async function CAListaMaterialesClient(args: {
  parentCode: string;
  dbsap: string;
  ipsap: string;
  warehouses?: string | string[];
}): Promise<ListaMaterialesRow[] | { error: unknown }> {
  try {
    const client = await soap.createClientAsync(wsdlUrl);

    const warehouses = Array.isArray(args.warehouses)
      ? args.warehouses.map(w => `'${w}'`).join(',')
      : args.warehouses;

    console.log('[SOAP‑REQUEST]', { dbsap: args.dbsap, ipsap: args.ipsap, warehouses });

    const [resp] = await client.CAListaMaterialesAsync({
      dbsap: args.dbsap,
      ipsap: args.ipsap,
      parentCode: args.parentCode,
      warehouses,
    });

    const raw = resp.CAListaMaterialesResult as unknown;
    console.log('[SOAP‑RESPONSE‑RAW]', JSON.stringify(raw).slice(0, 300));

    return typeof raw === 'string' ? JSON.parse(raw) : (raw as ListaMaterialesRow[]);
  } catch (err) {
    console.error('[SOAP‑ERROR]', err);
    return { error: err };
  }
}



// if (require.main === module) {
//   (async () => {
//     const data = await CAListaMaterialesClient({
//       dbsap: 'WPruebas_01_PY_MaryLinda',
//       ipsap: 'SAP-TEM',
//       warehouses: 'CA-0300,CA-0100',
//     });

//     if (Array.isArray(data)) {
//       console.log('✅ Filas:', data.length);
//       console.dir(data.slice(0, 5), { depth: null });
//     } else {
//       console.error('❌ WS error:', data.error);
//     }
//   })();
// }


// (async () => {
//   const data = await CAListaMaterialesClient({
//     dbsap: 'WPruebas_01_PY_MaryLinda',
//     ipsap: 'SAP-TEM',
//     warehouses: "'CA-0300','CA-0100'"
//   });

//   if (Array.isArray(data)) {
//     console.log('✅ Total filas recibidas:', data.length);
//     console.dir(data.slice(0, 5), { depth: null });
//   } else {
//     console.error('❌ Error:', data);
//   }
// })();