import { NextFunction, Request, Response, CookieOptions } from 'express';
import passport from 'passport';
import { CustomError } from '../../domain/errors/custom.error';
import { AuthService } from '../services/auth.service';
import { SiginUserDto } from '../../domain/dtos/auth/sigin-user.dto';
import { LoginUserDto } from '../../domain/dtos/auth/login-user.dto';

export class AuthController {

  constructor(public readonly authService: AuthService) {}

  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message });
    }
    return res.status(500).json({ error: 'Internal Server Error' });
  };

  static logout = (res: Response) => {
    res.cookie('access_token', '', { maxAge: 1 });
    res.cookie('refresh_token', '', { maxAge: 1 });
    res.cookie('logged_in', '', {
      maxAge: 1,
    });
  };

  public registerHandler = (
    req: Request, 
    res: Response,
    next: NextFunction
  ) => {
    const [error, registerDto] = SiginUserDto.create(req.body);

    if (error) return res.status(400).json({ error });

    this.authService
      .registerUser(registerDto!, next)
      .then((user) => res.json(user))
      .catch((error) => this.handleError(error, res));
  };

  public loginHandler = (
    req: Request, 
    res: Response, 
    next: NextFunction 
  ) => {
    const [error, loginDto] = LoginUserDto.access(req.body);
    if (error) return res.status(400).json({ error });

    this.authService 
      .loginUser(loginDto!, res) 
      .then((user) => res.json(user)) 
      .catch((error) => this.handleError(error, res));
  }; 

  public refreshAccessTokenHandler = ( 
    req: Request,  
    res: Response,  
    next: NextFunction 
  ) => {
    this.authService.refreshAccess(req, res, next);
  }

  public microsoft = () => {
    console.log('---- this is microsoft ----');
    return passport.authenticate('auth-microsoft', {
      prompt: 'select_account',
      session: false,
    });
  };

  public microsoftCallback = (req: Request, res: Response) => {
    console.log('---- this is microsoft callback ----');
    return (
      passport.authenticate('auth-microsoft', {
        failureRedirect: '/auth/microsoft',
        session: false,
      }),
      () => {
        return res.json(req.user);
      }
    );
  };

  public emailTokenValidation = (req: Request, res: Response, next: NextFunction) => {
    const { token } = req.params;

    this.authService
      .validateEmail(token)
      .then(() => res.json('Email validated'))
      .catch((error) => this.handleError(error, res));
  };

  public checkStatus = (req: Request, res: Response, next: NextFunction) => {
    // const [error, loginUserDto] = LoginUserDto.access()
  };

  public logoutHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      AuthController.logout(res);
      return res.status(200).json({ status: 'success' });
    } catch (err: any) {
      next(err);
    }
  };
}
