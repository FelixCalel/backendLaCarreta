// src/domain/repositories/lineaTiempo.repository.ts

import { ResultadoProceso } from "../../use-case/lineaTiempo/lineaTiempo.case";


export abstract class LineaTiempoRepository {
    abstract procesarPedidosEstado5(): Promise<ResultadoProceso>;
}
