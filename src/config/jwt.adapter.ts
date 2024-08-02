import { sign, verify, SignOptions } from 'jsonwebtoken';
import forge from 'node-forge';

class JWTGenerator {
    static generateKeyPair() {
        return new Promise<{ privateKey: string; publicKey: string }>((resolve, reject) => {
            forge.pki.rsa.generateKeyPair({ bits: 2048, workers: 2 }, (err, keypair) => {
                if (err) {
                    return reject(err);
                }
                const privateKey = forge.pki.privateKeyToPem(keypair.privateKey);
                const publicKey = forge.pki.publicKeyToPem(keypair.publicKey);
                resolve({ privateKey, publicKey });
            });
        });
    }

    static generateToken(
        payload: object,
        privateKey: string,
        options: SignOptions = {}
    ): Promise<string | null> {
        return new Promise((resolve, reject) => {
            sign(payload, privateKey, { ...options, algorithm: 'RS256' }, (err, token) => {
                if (err) {
                    console.log(err);
                    return reject(null);
                }
                resolve(token!);
            });
        });
    }

    static validateToken<T>(
        token: string,
        publicKey: string
    ): Promise<T | null> {
        return new Promise((resolve) => {
            verify(token, publicKey, { algorithms: ['RS256'] }, (err, decoded) => {
                if (err) {
                    console.error("---- Token verification error:", err + ' ---- fin del error ------------');
                    return resolve(null);
                }
                resolve(decoded as T);
            });
        });
    }

    static async signAccessToken(userId: number): Promise<{ token: string | null; privateKey: string; publicKey: string }> {
        const { privateKey, publicKey } = await this.generateKeyPair();
        const token = await this.generateToken({ sub: userId }, privateKey, { expiresIn: '1h' });
        return { token, privateKey, publicKey };
    }

    static async signRefreshToken(userId: number): Promise<{ token: string | null; privateKey: string; publicKey: string }> {
        const { privateKey, publicKey } = await this.generateKeyPair();
        const token = await this.generateToken({ sub: userId }, privateKey, { expiresIn: '7d' });
        return { token, privateKey, publicKey };
    }
}

export { JWTGenerator };
