import { NextFunction, Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { CustomError } from '../../domain/errors/customer.error';
import { LoginUserDto, SiginUserDto } from '../../domain/dto';
import { EmailService } from '../services/email.service'; // Asegúrate de que la ruta sea correcta

export class AuthController {
  constructor(public readonly authService: AuthService, private emailService: EmailService) {}

  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message });
    }
    return res.status(500).json({ error: 'Internal Server Error' });
  };

  static logout = (res: Response) => {
    res.cookie('access_token', '', { maxAge: 1 });
    res.cookie('refresh_token', '', { maxAge: 1 });
    res.cookie('logged_in', '', { maxAge: 1 });
  };

  public registerHandler = async (req: Request, res: Response, next: NextFunction) => {
    const [error, registerDto] = SiginUserDto.create(req.body);
    if (error) return res.status(400).json({ error });

    try {
      const user = await this.authService.registerUser(registerDto!, next);

      await this.emailService.sendEmail({
        from: 'no-reply@yourdomain.com',
        to: user.email,
        subject: 'Confirma tu cuenta',
        htmlBody: `<p>Por favor, confirma tu cuenta haciendo clic en el siguiente enlace: <a href="your-confirmation-link">Confirmar Cuenta</a></p>`
      });

      res.json(user);
    } catch (error) {
      this.handleError(error, res);
    }
  };

  public loginHandler = async (req: Request, res: Response, next: NextFunction) => {
    const [error, loginDto] = LoginUserDto.access(req.body);
    if (error) return res.status(400).json({ error });

    try {
      const user = await this.authService.loginUser(loginDto!, res);
      res.json(user);
    } catch (error) {
      this.handleError(error, res);
    }
  };

  public refreshAccessTokenHandler = (req: Request, res: Response, next: NextFunction) => {
    this.authService.refreshAccess(req, res, next);
  };

  public emailTokenValidation = async (req: Request, res: Response, next: NextFunction) => {
    const { token } = req.params;

    try {
      await this.authService.validateEmail(token);
      res.json('Email validated');
    } catch (error) {
      this.handleError(error, res);
    }
  };

  public sendPasswordResetHandler = async (req: Request, res: Response, next: NextFunction) => {
    const { email } = req.body;

    try {
      await this.authService.sendPasswordResetEmail(email);
      await this.emailService.sendEmail({
        from: 'no-reply@yourdomain.com',
        to: email,
        subject: 'Restablece tu contraseña',
        htmlBody: `<p>Para restablecer tu contraseña, haz clic en el siguiente enlace: <a href="your-reset-link">Restablecer Contraseña</a></p>`
      });

      res.status(200).json('Se ha enviado un correo electrónico con instrucciones para restablecer tu contraseña.');
    } catch (error) {
      this.handleError(error, res);
    }
  };
}
