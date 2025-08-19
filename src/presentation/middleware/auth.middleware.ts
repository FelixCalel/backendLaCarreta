import { NextFunction, Request, Response } from 'express';
import { JWTGenerator } from '../../config/jwt.adapter';
import { CustomError } from '../../domain/errors/custom.error';

export class AuthMiddleware {
    static validateJwt = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        let access_token: string | undefined;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            access_token = req.headers.authorization.split(' ')[1];
        } else if (req.cookies.access_token) {
            access_token = req.cookies.access_token;
        }

        if (!access_token) {
            return next(CustomError.unauthorized('You are not logged in'));
        }

        try {
            const decoded = await JWTGenerator.validateToken<{ sub: string }>(
                access_token,
                'accessToken'
            );

            if (!decoded) {
                throw CustomError.unauthorized("Invalid Token OR user doesn't exist");
            }

            const userId = Number(decoded.sub);
            if (isNaN(userId)) {
                throw CustomError.unauthorized("Invalid user ID");
            }

            next();

        } catch (error) {
            console.log(error);
            res.status(500).json({ error: '-------- Internal server Error --------' });
        }
    };
}
