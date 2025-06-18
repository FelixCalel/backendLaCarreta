export abstract class LineaTiempoDataSource {
    abstract avanzarEtapa(pedidoId: number, usuarioId: number): Promise<string>;
    abstract procesarPedidosEstado5(): Promise<{ procesados: number; errores: string[] }>;
}