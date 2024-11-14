import { sign, verify, SignOptions } from 'jsonwebtoken';
import { envs } from './envs';

const ACCESS_KEY = envs.ACCESS_TOKEN_PRIVATE_KEY;
const REFRESH_KEY = envs.REFRESH_TOKEN_PRIVATE_KEY;

const JWT_SEED = envs.JWT_SEED;
export class JWTGenerator {
    
    static generateToken( // signJWT
        payload: object,
        keyType: 'accessToken' | 'refreshToken',
        options: SignOptions = {}
    ): Promise<string | null> {
        return new Promise((resolve, reject) => {
            const key = keyType === 'accessToken' ? envs.ACCESS_TOKEN_PRIVATE_KEY : envs.REFRESH_TOKEN_PRIVATE_KEY;
            const privateKey = Buffer.from(key, 'base64').toString('ascii');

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
        keyType: 'accessToken' | 'refreshToken'
    ): Promise<T | null> {
        return new Promise((resolve) => {
            const key = keyType === 'accessToken' ? envs.ACCESS_TOKEN_PUBLIC_KEY : envs.REFRESH_TOKEN_PUBLIC_KEY;
            const publicKey = Buffer.from(key, 'base64').toString('ascii');
    
            verify(token, publicKey, (err, decoded) => {
                if (err) {
                    console.error("---- Token verification error:", err + ' ---- fin del error ------------');
                    return resolve(null);
                }
                resolve(decoded as T);
            });
        });
    }
    

}