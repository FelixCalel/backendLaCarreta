import { paisRoute } from '../../../presentation/catalogos/Paises/pais.routes';
export class PedidoProduccion {
    id: number;
    id_asigArea: number;
    cantidadUnidad?: number;
    id_unidadMedida: number;
    NoBatch?: number;
    completo: boolean;
    despacho?: number;
    faltante?: number;
    cantidad?: number;
    trazabilidad_Prod?: string;
    trazabilidad_Dig?: string;
    mp1ra?: number;
    mp2da?: number;
    mp3ra?: number;
    mpUtilizada?: number;
    mpSobrante?: number;
    rechazo?: number;
    basura?: number;
    detergente?: number;
    Desinfectante?: number;
    conservante?: number;
    Antioxidante?: number;
    cantidadRechazada?: number;
    create_at: Date;
    update_at?: Date;
    create_by: number;
    update_by?: number;
    state: boolean;
    id_detallePedido: number;
    itemCode?: string;
    productoNombre?: string;
    tienda?: string;
    pais?: string;
    deudorCodigo?: string;
    deudorNombre?: string;
    unidadMedida?: string;
    etapaId?: number | null;
    etapaNombre?: string | null;
    ptmq?: boolean;
    id_almacen?: number | null;
    almacen?: any | null;
    codigoAlmacen?: string;
    fechaPedido?: Date | null;
    fecha_orden_sap?: Date | null;
    comentario_sap?: string | null;
    docNum?: number | null;
    docEntry?: number | null;

    constructor({
        id,
        id_asigArea,
        cantidadUnidad,
        id_unidadMedida,
        NoBatch,
        completo = false,
        despacho,
        faltante,
        cantidad,
        trazabilidad_Prod,
        trazabilidad_Dig,
        mp1ra = 0,
        mp2da = 0,
        mp3ra = 0,
        mpUtilizada,
        mpSobrante,
        rechazo,
        basura,
        detergente,
        Desinfectante,
        conservante,
        Antioxidante,
        cantidadRechazada,
        create_at = new Date(),
        update_at,
        create_by,
        update_by,
        state = true,
        id_detallePedido,
        itemCode,
        productoNombre,
        tienda,
        pais,
        deudorCodigo,
        deudorNombre,
        unidadMedida,
        etapaId = null,
        etapaNombre = null,
        ptmq = false,
        id_almacen = null,
        almacen = null,
        codigoAlmacen,
        fechaPedido = null,
        fecha_orden_sap = null,
        comentario_sap = null,
        docNum = null,
        docEntry = null,
    }: Partial<PedidoProduccion>) {
        if (id === undefined) throw new Error("El campo 'id' es obligatorio");
        if (id_asigArea === undefined) throw new Error("El campo 'id_asigArea' es obligatorio");
        if (id_unidadMedida === undefined) throw new Error("El campo 'id_unidadMedida' es obligatorio");
        if (create_by === undefined) throw new Error("El campo 'create_by' es obligatorio");
        if (id_detallePedido === undefined) throw new Error("El campo 'id_detallePedido' es obligatorio");

        this.id = id;
        this.id_asigArea = id_asigArea;
        this.cantidadUnidad = cantidadUnidad;
        this.id_unidadMedida = id_unidadMedida;
        this.NoBatch = NoBatch;
        this.completo = completo;
        this.despacho = despacho;
        this.faltante = faltante;
        this.cantidad = cantidad;
        this.trazabilidad_Prod = trazabilidad_Prod;
        this.trazabilidad_Dig = trazabilidad_Dig;
        this.mp1ra = mp1ra;
        this.mp2da = mp2da;
        this.mp3ra = mp3ra;
        this.mpUtilizada = mpUtilizada;
        this.mpSobrante = mpSobrante;
        this.rechazo = rechazo;
        this.basura = basura;
        this.detergente = detergente;
        this.Desinfectante = Desinfectante;
        this.conservante = conservante;
        this.Antioxidante = Antioxidante;
        this.cantidadRechazada = cantidadRechazada;
        this.create_at = create_at;
        this.update_at = update_at;
        this.create_by = create_by;
        this.update_by = update_by;
        this.state = state;
        this.id_detallePedido = id_detallePedido;
        this.itemCode = itemCode;
        this.productoNombre = productoNombre;
        this.tienda = tienda;
        this.pais = pais;
        this.deudorCodigo = deudorCodigo;
        this.deudorNombre = deudorNombre;
        this.unidadMedida = unidadMedida;
        this.etapaId = etapaId;
        this.etapaNombre = etapaNombre;
        this.ptmq = ptmq;
        this.id_almacen = id_almacen;
        this.almacen = almacen;
        this.codigoAlmacen = codigoAlmacen;
        this.fechaPedido = fechaPedido;
        this.fecha_orden_sap = fecha_orden_sap;
        this.comentario_sap = comentario_sap;
        this.docNum = docNum;
        this.docEntry = docEntry;
    }

    static fromJson(json: Partial<PedidoProduccion>): PedidoProduccion {
        return new PedidoProduccion(json);
    }

    static fromObject(obj: Record<string, any>): PedidoProduccion {
        return new PedidoProduccion({
            id: obj.id,
            id_asigArea: obj.id_asigArea,
            cantidadUnidad: obj.cantidadUnidad,
            id_unidadMedida: obj.id_unidadMedida,
            NoBatch: obj.NoBatch,
            completo: obj.completo,
            despacho: obj.despacho,
            faltante: obj.faltante,
            cantidad: obj.cantidad,
            trazabilidad_Prod: obj.trazabilidad_Prod,
            trazabilidad_Dig: obj.trazabilidad_Dig,
            mp1ra: obj.mp1ra,
            mp2da: obj.mp2da,
            mp3ra: obj.mp3ra,
            mpUtilizada: obj.mpUtilizada,
            mpSobrante: obj.mpSobrante,
            rechazo: obj.rechazo,
            basura: obj.basura,
            detergente: obj.detergente,
            Desinfectante: obj.Desinfectante,
            conservante: obj.conservante,
            Antioxidante: obj.Antioxidante,
            create_at: obj.create_at,
            update_at: obj.update_at,
            create_by: obj.create_by,
            update_by: obj.update_by,
            state: obj.state,
            id_detallePedido: obj.id_detallePedido,
            itemCode: obj.itemCode,
            productoNombre: obj.productoNombre,
            tienda: obj.tienda,
            pais: obj.pais,
            deudorCodigo: obj.deudorCodigo,
            deudorNombre: obj.deudorNombre,
            unidadMedida: obj.unidadMedida,
            etapaId: obj.etapaId,
            etapaNombre: obj.etapaNombre,
            ptmq: obj.ptmq,
            id_almacen: obj.id_almacen,
            almacen: obj.almacen,
            cantidadRechazada: obj.cantidadRechazada,
            codigoAlmacen: obj.codigoAlmacen,
            fechaPedido: obj.fechaPedido,
            fecha_orden_sap: obj.fecha_orden_sap,
            comentario_sap: obj.comentario_sap,
            docNum: obj.docNum,
            docEntry: obj.docEntry,
        });
    }

    toPlainObject() {
        return {
            id: this.id,
            id_asigArea: this.id_asigArea,
            cantidadUnidad: this.cantidadUnidad,
            id_unidadMedida: this.id_unidadMedida,
            NoBatch: this.NoBatch,
            completo: this.completo,
            despacho: this.despacho,
            faltante: this.faltante,
            cantidad: this.cantidad,
            trazabilidad_Prod: this.trazabilidad_Prod,
            trazabilidad_Dig: this.trazabilidad_Dig,
            mp1ra: this.mp1ra,
            mp2da: this.mp2da,
            mp3ra: this.mp3ra,
            mpUtilizada: this.mpUtilizada,
            mpSobrante: this.mpSobrante,
            rechazo: this.rechazo,
            cantidadRechazada: this.cantidadRechazada,
            basura: this.basura,
            detergente: this.detergente,
            Desinfectante: this.Desinfectante,
            conservante: this.conservante,
            Antioxidante: this.Antioxidante,
            create_at: this.create_at,
            update_at: this.update_at,
            create_by: this.create_by,
            update_by: this.update_by,
            state: this.state,
            id_detallePedido: this.id_detallePedido,
            itemCode: this.itemCode,
            productoNombre: this.productoNombre,
            tienda: this.tienda,
            pais: this.pais,
            deudorCodigo: this.deudorCodigo,
            deudorNombre: this.deudorNombre,
            unidadMedida: this.unidadMedida,
            etapaId: this.etapaId,
            etapaNombre: this.etapaNombre,
            ptmq: this.ptmq,
            id_almacen: this.id_almacen,
            almacen: this.almacen,
            codigoAlmacen: this.codigoAlmacen,
            fechaPedido: this.fechaPedido,
            fecha_orden_sap: this.fecha_orden_sap,
            comentario_sap: this.comentario_sap,
            docNum: this.docNum,
            docEntry: this.docEntry,
        };
    }
}
