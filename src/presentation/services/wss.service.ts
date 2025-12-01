import { Server } from 'ws';

interface WssOptions {
    server: Server;
    path?: string; // Optional path if needed in future
}

export class WssService {

    private static _instance: WssService;
    private wss: Server;

    private constructor(options: WssOptions) {
        const { server, path = '/ws' } = options; // Default path if not provided, though currently handled by server upgrade
        this.wss = server;
        this.start();
    }

    static get instance(): WssService {
        if (!WssService._instance) {
            throw 'WssService is not initialized';
        }

        return WssService._instance;
    }

    static init(options: WssOptions) {
        WssService._instance = new WssService(options);
    }

    public sendMessage(type: string, payload: Object) {
        this.wss.clients.forEach(client => {
            if (client.readyState === 1) { // WebSocket.OPEN
                client.send(JSON.stringify({ type, payload }));
            }
        });
    }

    public start() {
        this.wss.on('connection', (ws: any) => {
            // console.log('Client connected');
            // ws.on('close', () => console.log('Client disconnected'));
        });
    }
}
