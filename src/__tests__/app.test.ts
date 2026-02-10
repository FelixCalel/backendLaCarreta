import { envs } from '../config/envs';
import { Server } from '../presentation/server';
import { logger } from '../config/logger';

jest.mock('../config/envs', () => ({
    envs: {
        PORT: 3000,
        HOST: 'localhost',
        PUBLIC_PATH: 'public',
    },
}));

jest.mock('../presentation/routes', () => ({
    AppRoutes: {
        routers: {},
    },
}));

jest.mock('../config/logger', () => ({
    logger: {
        error: jest.fn(),
    },
}));

const mockStart = jest.fn();
jest.mock('../presentation/server', () => ({
    Server: jest.fn().mockImplementation(() => ({
        start: mockStart,
    })),
}));

describe('App', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should invoke Server constructor and call start', async () => {
        await import('../app');

        expect(Server).toHaveBeenCalledTimes(1);
        expect(Server).toHaveBeenCalledWith({
            port: envs.PORT,
            host: envs.HOST,
            public_path: envs.PUBLIC_PATH,
            routes: expect.any(Object),
        });

        expect(mockStart).toHaveBeenCalledTimes(1);
    });
});
