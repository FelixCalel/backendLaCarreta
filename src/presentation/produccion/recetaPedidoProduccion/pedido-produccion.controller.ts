// src/presentation/receta/receta.controller.ts
import { Request, Response } from 'express';
import { CustomError } from '../../../domain/errors/custom.error';
import { PedidoRecetaProduccionRepository } from '../../../domain/repositories/produccion/pedido-produccion.repository';
import { UpdateProdPedidoRecetaDto } from '../../../domain/dtos/produccion/pedidoReceta/update-prod-pedido-receta.dto';
import { GetByPedidoRecetaCase } from '../../../domain/use-case/produccion/pedidoRecetaProduccion/get-by-pedido-receta.case';
import { UpdatePedidoRecetaCase } from '../../../domain/use-case/produccion/pedidoRecetaProduccion/update-pedido-receta.case';
import { FindOneProdPedidoRecetaDto } from '../../../domain/dtos/produccion/pedidoReceta/find-one-prod-pedido-receta.dto';
import { CreateProdPedidoRecetaDto } from '../../../domain/dtos/produccion/pedidoReceta/create-prod-pedido-receta.dto';
import { CreatePedidoRecetaCase } from '../../../domain/use-case/produccion/pedidoRecetaProduccion/create-pedido-receta.case';

export class PedidoRecetaController {
    constructor(private readonly repository: PedidoRecetaProduccionRepository) { }

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        console.error(error);
        return res.status(500).json({ error: 'Internal Server Error' });
    };

    public getByPedido = async (req: Request, res: Response) => {
        const { pedidoId } = req.params;
        const { id_almacen } = req.query;
        const [err, dto] = FindOneProdPedidoRecetaDto.create({ id: pedidoId, id_almacen });
        if (err) return res.status(400).json({ error: err });

        new GetByPedidoRecetaCase(this.repository)
            .execute(dto!)
            .then(list => res.json(list))
            .catch(e => this.handleError(e, res));
    };


    public updateById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [err, dto] = UpdateProdPedidoRecetaDto.create({ ...req.body, id });
        if (err) return res.status(400).json({ error: err });

        new UpdatePedidoRecetaCase(this.repository)
            .execute(dto!)
            .then(r => res.json(r))
            .catch(e => this.handleError(e, res));
    };

    public create = async (req: Request, res: Response) => {
        const [err, dto] = CreateProdPedidoRecetaDto.create(req.body);
        if (err) return res.status(400).json({ error: err });

        new CreatePedidoRecetaCase(this.repository)
            .execute(dto!)
            .then(receta => res.status(201).json(receta))
            .catch(e => this.handleError(e, res));
    };
}
