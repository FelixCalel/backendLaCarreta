import request from 'supertest';
import express, { Router } from 'express';
import { AuthMicrosfot365Routes } from '../routes';
import { prisma } from '../../../../data/postgres';
import bcrypt from 'bcryptjs';
import { JWTGenerator } from '../../../../config/jwt.adapter';
import { firebaseAdmin } from '../../../../config/firebase.config';

jest.mock('../../../../data/postgres', () => ({
    prisma: {
        usuario: {
            findFirst: jest.fn(),
        },
        asignar_role_modulo_opcion_permiso: {
            findMany: jest.fn(),
        },
    },
}));

jest.mock('bcryptjs', () => ({
    compare: jest.fn(),
}));

jest.mock('../../../../config/jwt.adapter', () => ({
    JWTGenerator: {
        generateToken: jest.fn(),
        validateToken: jest.fn(),
    },
}));

jest.mock('../../../../config/firebase.config', () => ({
    firebaseAdmin: {
        auth: jest.fn(),
    },
}));

jest.mock('../../../../infrastructure/services/recaptcha.service', () => {
    return {
        RecaptchaService: jest.fn().mockImplementation(() => {
            return {
                createAssessment: jest.fn().mockResolvedValue({ valid: true, score: 0.9 })
            }
        })
    }
});


describe('Auth Routes (Local & Firebase & Protected)', () => {
    let app: express.Application;

    beforeAll(() => {
        app = express();
        app.use(express.json());
        app.use('/login', AuthMicrosfot365Routes.routes);
    });

    beforeEach(() => {
        jest.clearAllMocks();
        (firebaseAdmin.auth as jest.Mock).mockReturnValue({
            verifyIdToken: jest.fn()
        });
    });

    describe('POST /login (Local)', () => {
        const mockUser = {
            id: 1,
            roleId: 1,
            nombre: 'Test User',
            correo: 'test@test.com',
            contrasena: 'hashedPassword',
            avatar: 'avatar.png',
            rutas: [],
            estaActivo: true
        };

        it('should login successfully with valid credentials', async () => {
            (prisma.usuario.findFirst as jest.Mock).mockResolvedValue(mockUser);
            (bcrypt.compare as jest.Mock).mockResolvedValue(true);
            (JWTGenerator.generateToken as jest.Mock).mockReturnValue('mockToken');
            (prisma.asignar_role_modulo_opcion_permiso.findMany as jest.Mock).mockResolvedValue([]);

            const response = await request(app)
                .post('/login/login')
                .send({ username: 'test@test.com', password: 'password123' });

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('accessToken', 'mockToken');
            expect(response.body).toHaveProperty('user');
            expect(response.body.user.correo).toBe('test@test.com');
        });

        it('should return 401 with invalid credentials', async () => {
            (prisma.usuario.findFirst as jest.Mock).mockResolvedValue(mockUser);
            (bcrypt.compare as jest.Mock).mockResolvedValue(false);

            const response = await request(app)
                .post('/login/login')
                .send({ username: 'test@test.com', password: 'wrongpassword' });

            expect(response.status).toBe(401);
            expect(response.body).toHaveProperty('error', 'Credenciales inválidas');
        });

        it('should return 400 if username or password missing', async () => {
            const response = await request(app)
                .post('/login/login')
                .send({ username: 'test@test.com' });

            expect(response.status).toBe(400);
        });
    });

    describe('POST /firebase (Login with Firebase)', () => {
        const mockFirebaseUser = {
            uid: 'firebaseUid123'
        };

        const mockDbUser = {
            id: 1,
            roleId: 2,
            nombre: 'Firebase User',
            correo: 'firebase@test.com',
            avatar: 'avatar.png',
            rutas: [],
            estaActivo: true
        };

        it('should login successfully with valid ID Token', async () => {
            const verifyIdTokenMock = jest.fn().mockResolvedValue(mockFirebaseUser);
            (firebaseAdmin.auth as jest.Mock).mockReturnValue({ verifyIdToken: verifyIdTokenMock });

            (prisma.usuario.findFirst as jest.Mock).mockResolvedValue(mockDbUser);

            (JWTGenerator.generateToken as jest.Mock).mockReturnValue('mockToken');
            (prisma.asignar_role_modulo_opcion_permiso.findMany as jest.Mock).mockResolvedValue([]);


            const response = await request(app)
                .post('/login/firebase')
                .send({ idToken: 'validFirebaseToken' });

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('accessToken', 'mockToken');
            expect(response.body.user.correo).toBe('firebase@test.com');
        });

        it('should return 401 if ID Token is invalid', async () => {
            const verifyIdTokenMock = jest.fn().mockRejectedValue(new Error('Invalid token'));
            (firebaseAdmin.auth as jest.Mock).mockReturnValue({ verifyIdToken: verifyIdTokenMock });

            const response = await request(app)
                .post('/login/firebase')
                .send({ idToken: 'invalidToken' });

            expect(response.status).toBe(401);
            expect(response.body).toHaveProperty('error', 'ID Token inválido');
        });
    });

    describe('GET /me (Protected)', () => {
        it('should return user data if token is valid', async () => {
            (JWTGenerator.validateToken as jest.Mock).mockReturnValue({ sub: '1', roleId: 1 });

            const mockUser = {
                id: 1,
                roleId: 1,
                nombre: 'Test User',
                correo: 'test@test.com',
                estaActivo: true,
                avatar: 'avatar.png',
                rutas: []
            };
            (prisma.usuario.findFirst as jest.Mock).mockResolvedValue(mockUser);
            (prisma.asignar_role_modulo_opcion_permiso.findMany as jest.Mock).mockResolvedValue([]);

            const response = await request(app)
                .get('/login/me')
                .set('Authorization', 'Bearer validToken');

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('user');
            expect(response.body.user.id).toBe(1);
        });

        it('should return 401 if token is missing', async () => {
            const response = await request(app)
                .get('/login/me');

            expect(response.status).toBe(401);
        });

        it('should return 401 if token is invalid', async () => {
            (JWTGenerator.validateToken as jest.Mock).mockReturnValue(null);

            const response = await request(app)
                .get('/login/me')
                .set('Authorization', 'Bearer invalidToken');

            expect(response.status).toBe(401);
        });
    });
});
