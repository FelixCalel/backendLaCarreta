import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { sign, verify, SignOptions } from 'jsonwebtoken';
import { envs } from './envs';

function readKey(keyPath: string): string {
    const abs = path.resolve(keyPath);
    try {
        return fs.readFileSync(abs, 'utf8');
    } catch (err) {
        throw new Error(`No pude leer la llave en "${abs}". ${String(err)}`);
    }
}

const ACCESS_PRIVATE = readKey(envs.ACCESS_TOKEN_PRIVATE_KEY_PATH);
const ACCESS_PUBLIC = readKey(envs.ACCESS_TOKEN_PUBLIC_KEY_PATH);
const REFRESH_PRIVATE = readKey(envs.REFRESH_TOKEN_PRIVATE_KEY_PATH);
const REFRESH_PUBLIC = readKey(envs.REFRESH_TOKEN_PUBLIC_KEY_PATH);

try { crypto.createPrivateKey(ACCESS_PRIVATE); } catch { throw new Error('ACCESS_TOKEN_PRIVATE_KEY inválida'); }
try { crypto.createPublicKey(ACCESS_PUBLIC); } catch { throw new Error('ACCESS_TOKEN_PUBLIC_KEY inválida'); }
try { crypto.createPrivateKey(REFRESH_PRIVATE); } catch { throw new Error('REFRESH_TOKEN_PRIVATE_KEY inválida'); }
try { crypto.createPublicKey(REFRESH_PUBLIC); } catch { throw new Error('REFRESH_TOKEN_PUBLIC_KEY inválida'); }

export class JWTGenerator {
    static generateToken(
        payload: object,
        keyType: 'accessToken' | 'refreshToken',
        options: SignOptions = {}
    ): string {
        const key = keyType === 'accessToken' ? ACCESS_PRIVATE : REFRESH_PRIVATE;
        return sign(payload, key, { ...options, algorithm: 'RS256' });
    }

    static validateToken<T>(
        token: string,
        keyType: 'accessToken' | 'refreshToken'
    ): T | null {
        const key = keyType === 'accessToken' ? ACCESS_PUBLIC : REFRESH_PUBLIC;
        try {
            return verify(token, key) as T;
        } catch (err) {
            console.error('Error al verificar el token:', err);
            return null;
        }
    }
}
