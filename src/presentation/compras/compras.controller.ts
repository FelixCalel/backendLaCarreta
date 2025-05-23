import { Request, Response } from 'express';
import { CustomError } from '../../domain/errors';
import { ComprasRepository } from '../../domain/repositories/compras.repository';
import { GetAllComprasCase } from '../../domain/use-case/compras/get-compras';
import { CreateComprasDto } from '../../domain/dtos/compras/create-compras';
import { CreateComprasCase } from '../../domain/use-case/compras/create-compras';
import { UpdateComprasDto } from '../../domain/dtos/compras/update.compras';
import { DeleteComprasCase } from '../../domain/use-case/compras/delete-compras';
import { UpdateEstadoComprasCase } from '../../domain/use-case/compras/state-compras';
import { UpdateComprasCase } from '../../domain/use-case/compras/update-compras';
import { UpdateFechaIngresoCase } from '../../domain/use-case/compras/update-fecha';

export class ComprasController {
    constructor(private readonly comprasRepository: ComprasRepository) { }

    private readonly handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        console.error('Unexpected Error:', error);
        return res.status(500).json({ error: 'Error interno del servidor' });
    };

    public getAll = async (req: Request, res: Response) => {
        try {
            const roleId = parseInt(req.params.roleId, 10);

            if (isNaN(roleId)) {
                return res.status(400).json({ message: "roleId es necesario y debe ser un número válido." });
            }

            const compras = await new GetAllComprasCase(this.comprasRepository).execute(roleId);

            res.json(compras);
        } catch (error) {
            this.handleError(error, res);
        }
    };


    public create = async (req: Request, res: Response) => {
        console.log('Cuerpo de la solicitud:', req.body);
        const [error, createComprasDto] = CreateComprasDto.create(req.body);

        if (error) {
            console.log('Error en la validación:', error);
            return res.status(400).json({ message: error });
        }

        try {
            await new CreateComprasCase(this.comprasRepository).execute(createComprasDto!);
            res.status(201).json({ message: 'Compra creada exitosamente' });
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public updateComprasById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, updateComprasDto] = UpdateComprasDto.create({ ...req.body, id: Number(id) });

        console.log('Datos recibidos para actualizar la compra:', updateComprasDto);

        if (error) {
            console.log('Error en la validación:', error);
            return res.status(400).json({ message: error });
        }

        try {
            await new UpdateComprasCase(this.comprasRepository).execute(updateComprasDto!);
            res.status(200).json({ message: 'Compra actualizada exitosamente' });
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public deleteById = async (req: Request, res: Response) => {
        const { id } = req.params;

        try {
            await new DeleteComprasCase(this.comprasRepository).execute(Number(id));
            res.status(200).json({ message: 'Compra eliminada exitosamente' });
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public updateEstadoComprasById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { estaActivo } = req.body;

        console.log('Valor de estaActivo recibido:', estaActivo);

        const [error, updateComprasDto] = UpdateComprasDto.create({ id: Number(id), estaActivo });

        if (error) {
            console.log('Error en la validación:', error);
            return res.status(400).json({ message: error });
        }

        try {
            await new UpdateEstadoComprasCase(this.comprasRepository).execute(updateComprasDto!);
            res.status(200).json({ message: 'Estado de la compra actualizado exitosamente' });
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public createConsolidation = async (req: Request, res: Response) => {
        try {
            const { estadoId, fecha } = req.body;
            if (!estadoId) {
                return res.status(400).json({ error: "estadoId es requerido." });
            }

            const resultado = await this.comprasRepository.createConsolidation(Number(estadoId), fecha);
            return res.json({
                message: "Consolidación completada",
                data: resultado,
            });
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public getConsolidatedByFecha = async (req: Request, res: Response) => {
        try {
            const fecha = req.query.fecha as string;
            if (!fecha) {
                return res.status(400).json({ error: "Se requiere la fecha en query param: ?fecha=yyyy-MM-dd" });
            }

            const data = await this.comprasRepository.getConsolidatedByFecha(fecha);
            return res.json({
                message: `Compras consolidadas en fecha ${fecha}`,
                data,
            });
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public asignarProveedor = async (req: Request, res: Response) => {
        const { compraId, proveedorId, cantidad } = req.body;

        if (!compraId || !proveedorId || cantidad <= 0) {
            return res.status(400).json({ error: 'Datos inválidos para la asignación' });
        }

        try {
            await this.comprasRepository.asignarProveedor(compraId, proveedorId, cantidad);
            res.status(200).json({ message: 'Proveedor asignado correctamente' });
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public desasignarProveedor = async (req: Request, res: Response) => {
        const { compraId, proveedorId } = req.body;

        if (!compraId || !proveedorId) {
            return res.status(400).json({ error: 'Datos inválidos para desasignación' });
        }

        try {
            await this.comprasRepository.desasignarProveedor(compraId, proveedorId);
            res.status(200).json({ message: 'Proveedor desasignado correctamente' });
        } catch (error) {
            this.handleError(error, res);
        }
    };


    public updateFechaIngreso = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { fechaIngreso } = req.body;

        console.log('ID recibido:', id);
        console.log('Fecha recibida en el controlador:', fechaIngreso);

        try {
            if (!/^\d{2}\/\d{2}\/\d{4}$/.test(fechaIngreso)) {
                return res.status(400).json({
                    message: 'Formato de fecha inválido. Use dd/MM/yyyy'
                });
            }

            const [error, updateComprasDto] = UpdateComprasDto.create({
                id: Number(id),
                fechaIngreso
            });

            if (error) {
                console.log('Error:', error);
                return res.status(400).json({ message: error });
            }

            await new UpdateFechaIngresoCase(this.comprasRepository)
                .execute(updateComprasDto!);

            return res.status(200).json({
                message: 'Fecha de orden actualizada exitosamente'
            });
        } catch (error) {
            console.error('Error inesperado:', error);
            return this.handleError(error, res);
        }
    };


}
