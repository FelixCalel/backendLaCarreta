import request from 'supertest';
import express, { Router } from 'express';
import { Server } from '../server';
import { initDB } from '../../config/database';
import { createApolloServer } from '../../graphql';

jest.mock('../../config/database', () => ({
    initDB: jest.fn(),
    prisma: { $queryRaw: jest.fn().mockResolvedValue([1]) },
}));

jest.mock('../../graphql', () => ({
    createApolloServer: jest.fn().mockResolvedValue({
        applyMiddleware: jest.fn(),
    }),
}));

jest.mock('../../config/logger', () => ({
    logger: {
        info: jest.fn(),
        error: jest.fn(),
    },
}));

jest.mock('../services/wss.service', () => ({
    WssService: {
        init: jest.fn(),
    },
}));

jest.mock('../../config/swagger.config', () => ({
    swaggerSpec: {},
}));

jest.mock('../middleware/cache.middleware', () => ({
    cacheMiddleware: () => (req: any, res: any, next: any) => next(),
}));

jest.mock('http', () => {
    const originalHttp = jest.requireActual('http');
    return {
        ...originalHttp,
        createServer: (handler: any) => {
            const server = originalHttp.createServer(handler);
            const originalListen = server.listen;
            server.listen = (port: any, ...args: any[]) => {
                if (port === 3000) {
                    const cb = args.find(a => typeof a === 'function');
                    if (cb) cb();
                    return server;
                }
                return originalListen.call(server, port, ...args);
            };
            return server;
        },
    };
});

describe('Server Integration', () => {
    let server: Server;
    const mockRoutes = Router();
    mockRoutes.get('/test', (req, res) => res.status(200).send('test route'));

    beforeEach(() => {
        jest.clearAllMocks();
        server = new Server({
            port: 3000,
            host: 'localhost',
            routes: mockRoutes,
        });
    });

    test('start() should call initDB and createApolloServer', async () => {
        await server.start();
        expect(initDB).toHaveBeenCalled();
        expect(createApolloServer).toHaveBeenCalled();
    });

    test('/health endpoint should return 200 OK', async () => {
        await server.start();

        const response = await request(server.app).get('/health');
        expect(response.status).toBe(200);
        expect(response.text).toBe('OK');
    });

    test('should use provided routes', async () => {
        await server.start();

        const response = await request(server.app).get('/api/test');
        expect(response.status).toBe(200);
        expect(response.text).toBe('test route');
    });

    test('SPA fallback should try to serve index.html', async () => {
        await server.start();
        const response = await request(server.app).get('/some/random/route');
        expect(response.status).not.toBe(500);
    });
});
