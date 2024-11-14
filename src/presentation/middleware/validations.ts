import { NextFunction, Request, Response } from 'express';
import { CustomError } from '../../domain/errors/custom.error';


export const requireUser = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = res.locals.user;
    if (!user) {
      return next(CustomError.unauthorized(`Invalid token or session has expired`));
    }

    next();
  } catch (err: any) {
    next(err);
  }
};

