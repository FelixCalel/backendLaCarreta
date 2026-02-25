import { Request, Response } from 'express';
import { CiudadController } from './ciudad.controller';
import { CiudadRepository } from '../../../domain/repositories/ciudad.repository';
import { GetAllCiudadCase } from '../../../domain/use-case/ciudad/get-ciudad';
import { CreateCiudadCase } from '../../../domain/use-case/ciudad/create-ciudad';
import { UpdateCiudadCase } from '../../../domain/use-case/ciudad/update-ciudad';
import { DeleteCiudadCase } from '../../../domain/use-case/ciudad/delete-ciudad';
import { UpdateEstadoCiudadCase } from '../../../domain/use-case/ciudad/state-ciudad';
import { Ciudad } from '../../../domain/entities/ciudad.entity';

jest.mock('../../../domain/use-case/ciudad/get-ciudad');
jest.mock('../../../domain/use-case/ciudad/create-ciudad');
jest.mock('../../../domain/use-case/ciudad/update-ciudad');
jest.mock('../../../domain/use-case/ciudad/delete-ciudad');
jest.mock('../../../domain/use-case/ciudad/state-ciudad');

describe('CiudadController', () => {

    let req: Partial<Request>;
    let res: Partial<Response>;
    let next: jest.Mock;
    let mockRepository: jest.Mocked<CiudadRepository>;
    let ciudadController: CiudadController;

    const mockResponse = () => {
        const res: Partial<Response> = {};
        res.status = jest.fn().mockReturnValue(res);
        res.json = jest.fn().mockReturnValue(res);
        return res;
    };

    beforeEach(() => {
        jest.clearAllMocks();
        jest.spyOn(console, 'log').mockImplementation(() => { });
        jest.spyOn(console, 'error').mockImplementation(() => { });

        req = {};
        res = mockResponse();
        next = jest.fn();
        mockRepository = {} as any;
        ciudadController = new CiudadController(mockRepository);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test('getAll calls GetAllCiudadCase and returns valid response', async () => {
        const mockExecute = jest.fn().mockResolvedValue([]);
        (GetAllCiudadCase as jest.Mock).mockImplementation(() => ({
            execute: mockExecute,
        }));

        await ciudadController.getAll(req as Request, res as Response);

        expect(GetAllCiudadCase).toHaveBeenCalledWith(mockRepository);
        expect(mockExecute).toHaveBeenCalled();
        expect(res.json).toHaveBeenCalledWith([]);
    });

    test('create calls CreateCiudadCase and returns 201', async () => {
        req.body = { nombre: 'Cali', paisId: 1, estaActivo: true };
        const mockExecute = jest.fn().mockResolvedValue({} as Ciudad);
        (CreateCiudadCase as jest.Mock).mockImplementation(() => ({
            execute: mockExecute,
        }));

        await ciudadController.create(req as Request, res as Response);

        expect(CreateCiudadCase).toHaveBeenCalledWith(mockRepository);
        expect(mockExecute).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({ message: 'Ciudad creada exitosamente' });
    });

    test('create returns 400 if validation fails', async () => {
        req.body = { paisId: 1 };

        await ciudadController.create(req as Request, res as Response);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: expect.any(String) }));
    });

    test('updateCiudadById calls UpdateCiudadCase and returns 200', async () => {
        req.params = { id: '1' };
        req.body = { nombre: 'Cali Updated' };
        const mockExecute = jest.fn().mockResolvedValue({} as Ciudad);
        (UpdateCiudadCase as jest.Mock).mockImplementation(() => ({
            execute: mockExecute,
        }));

        await ciudadController.updateCiudadById(req as Request, res as Response);

        expect(UpdateCiudadCase).toHaveBeenCalledWith(mockRepository);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: 'Ciudad actualizada exitosamente' });
    });

    test('deleteById calls DeleteCiudadCase and returns 200', async () => {
        req.params = { id: '1' };
        const mockExecute = jest.fn().mockResolvedValue(undefined);
        (DeleteCiudadCase as jest.Mock).mockImplementation(() => ({
            execute: mockExecute,
        }));

        await ciudadController.deleteById(req as Request, res as Response);

        expect(DeleteCiudadCase).toHaveBeenCalledWith(mockRepository);
        expect(mockExecute).toHaveBeenCalledWith(1);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: 'Ciudad eliminada exitosamente' });
    });

    test('updateEstadoCiudadById calls UpdateEstadoCiudadCase and returns 200', async () => {
        req.params = { id: '1' };
        req.body = { estaActivo: false };
        const mockExecute = jest.fn().mockResolvedValue({} as Ciudad);
        (UpdateEstadoCiudadCase as jest.Mock).mockImplementation(() => ({
            execute: mockExecute,
        }));

        await ciudadController.updateEstadoCiudadById(req as Request, res as Response);

        expect(UpdateEstadoCiudadCase).toHaveBeenCalledWith(mockRepository);
        expect(mockExecute).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: 'Estado de la Ciudad actualizado exitosamente' });
    });

});
