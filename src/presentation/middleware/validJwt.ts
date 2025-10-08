import { NextFunction, Response } from 'express';
import { JwtPayload, verify } from 'jsonwebtoken';
import dotenv from 'dotenv';
import { CustomRequest } from '../../domain/interfaces/iexpress';
// import prismadb from '../models/prismadb';
// import { CustomRequest } from '../ts/interfaces/iexpress';

dotenv.config();

export const validJwt = async (
    // req: Request,
    req: CustomRequest,
    res: Response,
    next: NextFunction
) => {

    const token = req.header('x-token');

    if (!token) return res.status(400).json({
        msg: 'Missing Token'
    })

    try {

        const secretOrKey = process.env.SECRETORPRIVATEKEY || '';

        verify(token, secretOrKey) as JwtPayload;

        // const userJWT = await prisma.users.findFirst({
        //     where:{
        //         id: uid
        //     }
        // })

        // if( !userJWT ){
        //     return res.status(401).json({
        //         msg:'Token no valid or User Id not valid'
        //     })
        // }

        //req.user = userJWT;

        next();

    } catch (error) {

        next(error)

        res.status(401).json({ msg: 'No valid Token' })
    }

}