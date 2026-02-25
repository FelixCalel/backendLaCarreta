import request from 'supertest';
import express, { Router } from 'express';
import { ciudadRoute } from './ciudad.routes';
import { CiudadController } from './ciudad.controller';

jest.mock('./ciudad.controller');
jest.mock('../../../infrastructure/repositories/ciudad.repository.impl');
jest.mock('../../../infrastructure/datasource/ciudad.datasource.impl');

describe('Ciudad Routes', () => {

    let app: express.Application;
    let mockCiudadController: any;

    beforeEach(() => {
        jest.clearAllMocks();

        mockCiudadController = {
            create: jest.fn((req, res) => res.status(201).json({ message: 'Create called' })),
            getAll: jest.fn((req, res) => res.status(200).json({ message: 'GetAll called' })),
            updateCiudadById: jest.fn((req, res) => res.status(200).json({ message: 'Update called' })),
            deleteById: jest.fn((req, res) => res.status(200).json({ message: 'Delete called' })),
            updateEstadoCiudadById: jest.fn((req, res) => res.status(200).json({ message: 'UpdateState called' })),
        };

        (CiudadController as jest.Mock).mockImplementation(() => mockCiudadController);

        app = express();
        app.use(express.json());
        app.use('/api/ciudad', ciudadRoute.routes);
    });

    test('POST /api/ciudad/create should call controller.create', async () => {
        await request(app)
            .post('/api/ciudad/create')
            .send({ nombre: 'Test City' })
            .expect(201)
            .expect({ message: 'Create called' });

        expect(mockCiudadController.create).toHaveBeenCalled();
    });

    test('GET /api/ciudad/todos should call controller.getAll', async () => {
        await request(app)
            .get('/api/ciudad/todos')
            .expect(200)
            .expect({ message: 'GetAll called' });

        expect(mockCiudadController.getAll).toHaveBeenCalled();
    });

    test('PUT /api/ciudad/actualizar/:id should call controller.updateCiudadById', async () => {
        await request(app)
            .put('/api/ciudad/actualizar/1')
            .send({ nombre: 'Updated City' })
            .expect(200)
            .expect({ message: 'Update called' });

        expect(mockCiudadController.updateCiudadById).toHaveBeenCalled();
    });

    test('DELETE /api/ciudad/eliminar/:id should call controller.deleteById', async () => {
        await request(app)
            .delete('/api/ciudad/eliminar/1')
            .expect(200)
            .expect({ message: 'Delete called' });

        expect(mockCiudadController.deleteById).toHaveBeenCalled();
    });

    test('PATCH /api/ciudad/actualizar-estado/:id should call controller.updateEstadoCiudadById', async () => {
        await request(app)
            .patch('/api/ciudad/actualizar-estado/1')
            .send({ estaActivo: false })
            .expect(200)
            .expect({ message: 'UpdateState called' });

        expect(mockCiudadController.updateEstadoCiudadById).toHaveBeenCalled();
    });

});
