import * as crypto from 'crypto';

  function base64URLEncode(str: Buffer): string {
    return str.toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
}

  function sha256(buffer: Buffer): Buffer {
    return crypto.createHash('sha256').update(buffer).digest();
}

export const verifier: string = base64URLEncode(crypto.randomBytes(32));
export const challenge: string = base64URLEncode(sha256(Buffer.from(verifier, 'utf-8')));
