import { NextFunction, Request, Response } from 'express';
import { prisma } from '../../data/postgres';
import { JWTGenerator } from '../../config/jwt.adapter';
import { CustomError } from '../../domain/errors/custom.error';

export class AuthMiddleware {
    //deserializeUser
    static validateJwt = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        let access_token;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            access_token = req.headers.authorization.split(' ')[1];
        } else if (req.cookies.access_token) {
            access_token = req.cookies.access_token;
        }

        if (!access_token) {
            return next(CustomError.unauthorized('You are not logged in'));
        }

        try {
            // Validate Access Token
            const decoded = await JWTGenerator.validateToken<{ sub: string }>(
                access_token,
                "accessToken"
            );

            if (!decoded) throw CustomError.unauthorized("Invalid Token OR user doesn't exist");

            // Convert decoded.sub to number
            const userId = Number(decoded.sub);
            if (isNaN(userId)) throw CustomError.unauthorized("Invalid user ID");

            // Check if user still exists
            // const userJWT = await prisma.users.findFirst({
            //     where: {
            //         id: userId,
            //         isActive: true
            //     }
            // });

            // if (!userJWT) {
            //     return next(CustomError.unauthorized('User with that token no longer exists'));
            // }

            // This is really important (Helps us know if the user is logged in from other controllers)
            // You can do: (req.user or res.locals.user)
            //res.locals.user = userJWT;

            next();

        } catch (error) {
            console.log(error);
            res.status(500).json({ error: '-------- Internal server Error --------' });
        }
    }
}
