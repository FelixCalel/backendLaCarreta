import * as soap from "soap";
import { envs } from "./envs";
import { ListaMaterialesRow } from "../domain/interfaces/iServices/iItems";

const wsdlUrl = envs.WSDLURL.toString();

export async function consultaClientesAsync(args: {}) {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const result2 = await client.vpyConsultaItmesInventarioAsync(args);
    const result = await client.consultaClientesAsync(args);

    const datosSerializados = JSON.stringify(
      result[0]["consultaClientesResult"],
      null,
      2
    );
    const datos = JSON.parse(datosSerializados);
    return datos;
  } catch (error) {
    return { error: { message: error } };
  }
}

export async function consultaClientes() {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const result = await client.ConsultaSAPSoap.consultaClientes({
    });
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
    const catalogo = descripcion["ConsultaSAP"]["ConsultaSAPSoap"];

    return catalogo;
  } catch (err) {
    console.error(err);
    return { error: { message: err || "Error desconocido" } };
  }
}

export async function listarEmpresas() {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const empresas = client.queryGetEmpresasAsync();
  } catch (error) { }
}

export async function consultaSociosNegocioPorFechas(args: {}) {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const result = await client.consultaSociosNegocioPorFechasAsync(args);
    const datosSerializados = JSON.stringify(
      result[0]["consultaSociosNegocioPorFechasResult"],
      null,
      2
    );
    const datos = JSON.parse(datosSerializados);

    return datos;
  } catch (error) {
    console.error(error);
    return { error: { message: error || "Error desconocido" } };
  }
}

export async function priceListClient(args: object) {
  try {
    const client = await soap.createClientAsync(wsdlUrl);
    const result = await client.vpyConsultaPriceListsAsync(args);

    const dataSeralize = JSON.stringify(
      result[0]["vpyConsultaPriceListsResult"],
      null,
      2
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
      result[0]["vpyConsultaPreciosxListaResult"],
      null,
      2
    );
    const data = JSON.parse(dataSeralize);

    return data;
  } catch (error) {
    return {
      error: `THIS ERROR IS IN CONFIG Price by list ${error}`,
    };
  }
}

export async function ItemsResultClient(args: {
  dbsap: string;
  ipsap: string;
  warehouses?: string | string[];
}) {
  let attempts = 0;
  const maxAttempts = 2;
  let lastError: any;

  while (attempts < maxAttempts) {
    try {
      attempts++;
      if (attempts > 1) {
        console.log(`[SOAP-RETRY-VPYSTOCK] Reintentando solicitud (Intento ${attempts}/${maxAttempts})...`);
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      const client = await soap.createClientAsync(wsdlUrl);
      const warehouses = Array.isArray(args.warehouses)
        ? args.warehouses.map((w) => `'${w}'`).join(",")
        : args.warehouses;

      const payload = {
        ...args,
        warehouses,
      };

      console.log(`[SOAP-REQUEST-VPYSTOCK] (Intento ${attempts})`, payload);

      const dataRuslt = await client.vpyStockAsync(payload);

      const dataSeralize = JSON.stringify(
        dataRuslt[0]["vpyStockResult"],
        null,
        2
      );
      const data = JSON.parse(dataSeralize);
      return data;
    } catch (error) {
      console.error(`[SOAP-ERROR-VPYSTOCK] Falló el intento ${attempts}:`, error);
      lastError = error;
    }
  }

  return {
    error: `THIS ERROR IS IN CONFIG VPY (After ${maxAttempts} attempts): ${lastError}`,
  };
}

export interface CrearOrdenArgs {
  dbsap: string;
  ipsap: string;
  moneda: string;
  cardcode: string;
  U_FacNom: string;
  U_SubCliente: string;
  nit: string;
  fechaEntrega: string;
  comentarios: string;
  detalles: string;
}
export async function crearOrdenVentaAdapter(
  a: CrearOrdenArgs
): Promise<string> {
  return withRetry(async () => {
    const client = await soap.createClientAsync(wsdlUrl, { escapeXML: false });
    const [resp] = await client.crear_orden_ventaAsync({
      ...a,
      detalles: `<![CDATA[${a.detalles}]]>`,
    });
    const result = (resp as any).crear_orden_ventaResult;
    console.log("Respuesta completa de SAP:", result);
    return result;
  }, 'crear_orden_venta');
}

export interface InsertOrdenFabricacionArgs {
  dbsap: string;
  ipsap: string;
  itemPadre: string;
  cantidadPlanificada: number;
  warehousePadre: string;
  comentarios: string;
  fechaContabilizacion: string;
  detalles: string;
}

export async function InsertOrdenFabricacionAdapter(
  a: InsertOrdenFabricacionArgs
): Promise<string> {
  return withRetry(async () => {
    const client = await soap.createClientAsync(wsdlUrl, { escapeXML: false });
    const [resp] = await client.InsertOrdenFabricacionAsync({
      ...a,
      detalles: `<![CDATA[${a.detalles}]]>`,
    });
    const result = (resp as any).InsertOrdenFabricacionResult;
    console.log("Respuesta completa de SAP InsertOrdenFabricacion:", result);
    return result;
  }, 'InsertOrdenFabricacion');
}

export async function CAListaMaterialesClient(args: {
  dbsap: string;
  ipsap: string;
  warehouses?: string | string[];
}): Promise<ListaMaterialesRow[] | { error: unknown }> {
  try {
    const client = await soap.createClientAsync(wsdlUrl, {
      request: require('axios').create({ timeout: 0 })
    });

    const warehouses = Array.isArray(args.warehouses)
      ? args.warehouses.map((w) => `'${w}'`).join(",")
      : args.warehouses;

    console.log("[SOAP‑REQUEST]", {
      dbsap: args.dbsap,
      ipsap: args.ipsap,
      warehouses,
    });

    const [resp] = await client.CAListaMaterialesAsync({
      dbsap: args.dbsap,
      ipsap: args.ipsap,
      warehouses,
    });

    const raw = resp.CAListaMaterialesResult as unknown;
    console.log("[SOAP‑RESPONSE‑RAW]", JSON.stringify(raw).slice(0, 300));

    if (!raw) {
      console.warn("[SOAP] Response is empty, returning empty array.");
      return [];
    }

    return typeof raw === "string"
      ? JSON.parse(raw)
      : (raw as ListaMaterialesRow[]);
  } catch (err) {
    console.error("[SOAP‑ERROR]", err);
    return { error: err };
  }
}

export async function StockDisponibleCAClient(args: {
  dbsap: string;
  ipsap: string;
  itemcode: string;
}) {
  const maxAttempts = 2;
  let attempts = 0;

  while (attempts < maxAttempts) {
    attempts++;
    try {
      const client = await soap.createClientAsync(wsdlUrl);

      if (attempts > 1) {
        console.log(`[SOAP‑REQUEST‑STOCK] (Reintento ${attempts}/${maxAttempts})`, args);
      } else {
        console.log("[SOAP‑REQUEST‑STOCK]", args);
      }

      const [resp] = await client.StockDisponibleCAAsync(args);

      const raw = resp.StockDisponibleCAResult as unknown;
      console.log("[SOAP‑RESPONSE‑RAW‑STOCK]", typeof raw === "string" ? raw.slice(0, 300) : raw);

      if (!raw) {
        console.warn("[SOAP] Stock response is empty");
        return null;
      }

      if (typeof raw === "string") {
        let sanitizedRaw = raw.replace(/(?<![{[:,\[]\s*)"(?!\s*[}\]:,\]])/g, '\\"');
        try {
          return JSON.parse(sanitizedRaw);
        } catch (parseError) {
          console.error("[SOAP‑ERROR‑STOCK] Failed to parse sanitized string", parseError);
          console.error("[SOAP‑ERROR‑STOCK] Original string:", raw);
          throw parseError;
        }
      }

      return raw;
    } catch (err: any) {
      console.error(`[SOAP‑ERROR‑STOCK] Error en intento ${attempts}:`, err?.message || err);

      if (attempts >= maxAttempts) {
        console.error("[SOAP‑ERROR‑STOCK] Se alcanzó el límite de reintentos. Devolviendo error completo.");
        return { error: err };
      }

      await new Promise(resolve => setTimeout(resolve, 500));
    }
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
//       console.log(' Filas:', data.length);
//       console.dir(data.slice(0, 5), { depth: null });
//     } else {
//       console.error(' WS error:', data.error);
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

// Bloque de prueba para crear_orden_venta
// (async () => {
//   try {
//     console.log("Probando crear_orden_venta...");
//     const args: CrearOrdenArgs = {
//       dbsap: "WPruebas_01_PY_MaryLind",
//       ipsap: "SAP-TEM",
//       moneda: "QTZ",
//       cardcode: "DEU-0260",
//       U_FacNom: "UNISUPER S.A.",
//       U_SubCliente: "TORRE VILLA NUEVA GUATEMALA",
//       nit: "2653247-6",
//       fechaEntrega: "2025-09-25",
//       comentarios: "comentariooo",
//       detalles: JSON.stringify([
//         { itemcode: "025.015.050", cantidad: 11, precio: 0 },
//         { itemcode: "025.999.018", cantidad: 13, precio: 0 },
//         { itemcode: "025.015.110", cantidad: 66, precio: 0 },
//         { itemcode: "305.240.250", cantidad: 30, precio: 0 },
//       ]),
//     };
//     console.log("Enviando a SAP crear_orden_venta con args:", args);
//     const data = await crearOrdenVentaAdapter(args);
//     console.log(" Respuesta de crear_orden_venta:", data);
//   } catch (error) {
//     console.error(" Error en la prueba de crear_orden_venta:", error);
//   }
// })();

const RETRYABLE_CODES = ['ECONNRESET', 'ETIMEDOUT', 'EHOSTUNREACH', 'ENOTFOUND', 'ECONNREFUSED'];

async function withRetry<T>(fn: () => Promise<T>, label: string, maxAttempts = 2): Promise<T> {
  let attempts = 0;
  let lastError: any;
  while (attempts < maxAttempts) {
    attempts++;
    try {
      if (attempts > 1) {
        console.log(`[SOAP-RETRY] ${label} (Intento ${attempts}/${maxAttempts})...`);
      }
      return await fn();
    } catch (error: any) {
      lastError = error;
      const isRetryable = RETRYABLE_CODES.includes(error.code) || error.message?.includes('ECONNRESET');
      if (!isRetryable || attempts >= maxAttempts) {
        throw error;
      }
      console.warn(`[SOAP-RETRYABLE-ERROR] ${label} falló (intento ${attempts}):`, error.message || error);
      await new Promise(resolve => setTimeout(resolve, 1000 * attempts));
    }
  }
  throw lastError;
}

