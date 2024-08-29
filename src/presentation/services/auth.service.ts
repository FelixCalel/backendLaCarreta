// import { Response, CookieOptions, NextFunction, Request } from 'express';
// import fs from 'fs';
// import Hoga from 'hogan.js';
// import { signToken } from './user.service';
// import { CustomError } from '../../domain/errors/custom.error';
// import { envs } from '../../config/envs';
// import { SiginUserDto } from '../../domain/dtos/auth/sigin-user.dto';
// import { LoginUserDto } from '../../domain/dtos/auth/login-user.dto';
// import { bcryptAdpter } from '../../config/bcryp.adapter';
// import { JWTGenerator } from '../../config/jwt.adapter';
// import { authPaths } from '../../ts/paths/sap/auth/eAuthPaths';
// import { prisma } from "../../data/postgres";
// import { PrismaClient } from "@prisma/client";
// import { UserEntity } from '../../domain/entities/user/user.entity';
// import { EmailService } from '../services/email.service';
// import { bcrypAdapter } from '../../config/bcrypt.adapter';

// const prismadb = PrismaClient;

// export class AuthService {
//   constructor(private readonly emailService: EmailService) {}

//   static accessTokenCookieOptions: CookieOptions = {
//     expires: new Date(Date.now() + envs.ACCESS_TOKEN_EXPIRES_IN * 60 * 1000),
//     maxAge: envs.ACCESS_TOKEN_EXPIRES_IN * 60 * 1000,
//     httpOnly: true,
//     sameSite: 'lax',
//   };

//   static refreshTokenCookieOptions: CookieOptions = {
//     expires: new Date(Date.now() + envs.REFRESH_TOKEN_EXPIRES_IN * 60 * 1000),
//     maxAge: envs.REFRESH_TOKEN_EXPIRES_IN * 60 * 1000,
//     httpOnly: true,
//     sameSite: 'lax',
//   };

//   public async registerUser(registerUserDto: SiginUserDto, next: NextFunction) {
//     try {
//       const emailExist = await prisma.usuario.findFirst({
//         where: {
//           correo: registerUserDto.email,
//         },
//       });
  
//       const userNameExist = await prisma.usuario.findFirst({
//         where: {
//           nombre: registerUserDto.nombre,
//         },
//       });
  
//       if (emailExist) throw CustomError.badRequest('User Email already exists');
//       if (userNameExist) throw CustomError.badRequest('User Name already exists');
  
//       // Usar el bcrypAdapter para encriptar la contraseña antes de guardarla en la base de datos
//       console.log('Contraseña original:', registerUserDto.password);
//       const hashedPassword = bcrypAdapter.hash(registerUserDto.password);
//       console.log('Contraseña encriptada (hash):', hashedPassword);
  
//       // Guardar el usuario en la base de datos
//       const newUser = await prisma.usuario.create({
//         data: {
//           nombre: registerUserDto.userName,
//           correo: registerUserDto.email,
//           contrasena: hashedPassword, // Guardar la contraseña encriptada
//         },
//       });
  
//       const { password, ...rest } = newUser;
  
//       const { access_token } = await signToken(rest);
  
//       if (!access_token)
//         throw CustomError.internalServer('Error while creating JWT');
  
//       return {
//         status: 'success',
//         user: { ...rest },
//         token: access_token,
//       };
//     } catch (error) {
//       throw CustomError.internalServer(`${error}`);
//       next(error);
//     }
//   }
  
  

//   public loginUser = async (loginUserDto: LoginUserDto, res: Response) => {
//     // Buscar si el usuario existe en la base de datos por su correo electrónico
//     const existUser = await prisma.usuario.findFirst({
//       where: {
//         correo: loginUserDto.email,
//       },
//       include: {
//         role: true,
//       },
//     });
  
//     // Verificar si el usuario no existe
//     if (!existUser) throw CustomError.badRequest('User does not exist here!');
  
 
//     // Comparar la contraseña ingresada con la contraseña almacenada en la base de datos
//     const isMatch = bcrypAdapter.compare(
//       loginUserDto.password,
//       existUser.contrasena,
//     );
  
//     console.log('Resultado de la comparación:', isMatch);
  
//     // Verificar si las contraseñas no coinciden
//     if (!isMatch) throw CustomError.badRequest('La contraseña no es válida');
  
//     const { contrasena, ...userProperties } = UserEntity.fromObject(existUser);
//     const { access_token, refresh_token } = await signToken(existUser);
  
//     res.cookie(
//       'access_token',
//       access_token,
//       AuthService.accessTokenCookieOptions,
//     );
//     res.cookie(
//       'refresh_token',
//       refresh_token,
//       AuthService.refreshTokenCookieOptions,
//     );
//     res.cookie('logged_in', true, {
//       ...AuthService.accessTokenCookieOptions,
//       httpOnly: false,
//     });
  
//     if (!access_token)
//       throw CustomError.internalServer('Error while creating JWT');
  
//     return {
//       status: 'success',
//       user: userProperties,
//       token: access_token,
//     };
//   };
  

//   private sendEmailValidationLink = async (email: string) => {
//     const { access_token } = await signToken({
//       email,
//     });

//     if (!access_token) throw CustomError.internalServer('Error getting jwt');

//     const link = `${envs.WEBSERVICE_URL}${authPaths.auth}/email-token/${access_token}`;
//     const template = fs.readFileSync(
//       'src/views/verificationEmail.hjs',
//       'utf-8',
//     );
//     const html = Hoga.compile(template);

//     const optionsToSendEmail = {
//       from: envs.MAILER_USER,
//       to: email,
//       subject: 'Validate your email',
//       htmlBody: html.render({ link: link }),
//     };

//     console.table({
//       from: optionsToSendEmail.from,
//       to: optionsToSendEmail.to,
//       subject: optionsToSendEmail.subject,
//     });

//     const isSent = await this.emailService.sendEmail(optionsToSendEmail);

//     if (!isSent) {
//       console.error('Error sending validation email -------------');
//       throw CustomError.internalServer('Error sending email');
//     }

//     return true;
//   };

//   private async sendWelcomeEmail(email: string, userName: string) {
//     const subject = 'Welcome to our platform!';
//     const htmlBody = `
//       <h1>Welcome, ${userName}!</h1>
//       <p>Thank you for signing up to our platform. We're excited to have you on board!</p>
//     `;

//     const optionsToSendEmail = {
//       from: envs.MAILER_USER,
//       to: email,
//       subject,
//       htmlBody,
//     };

//     const isSent = await this.emailService.sendEmail(optionsToSendEmail);

//     if (!isSent) {
//       console.error('Error sending welcome email');
//       throw CustomError.internalServer('Error sending welcome email');
//     }
//   }

//   public async signToken(user: any) {
//     const access_token = await JWTGenerator.generateToken(
//       { id: user.id, email: user.email },
//       'accessToken',
//       { expiresIn: `${envs.ACCESS_TOKEN_EXPIRES_IN}m` },
//     );

//     const refresh_token = await JWTGenerator.generateToken(
//       { id: user.id, email: user.email },
//       'refreshToken',
//       { expiresIn: `${envs.REFRESH_TOKEN_EXPIRES_IN}m` },
//     );

//     return { access_token, refresh_token };
//   }


//   public validateEmail = async (token: string) => {
//     const decoded = await JWTGenerator.validateToken<{
//       sub: string;
//       email: string;
//     }>(token, 'refreshToken');

//     if (!decoded) throw CustomError.unauthorized('Token invalido');

//     const { correo } = decoded;
//     if (!correo) throw CustomError.internalServer('Email not in token');

//     const user = await prisma.usuario.findFirst({
//       where: {
//         correo,
//       },
//     });

//     if (!user) throw CustomError.internalServer('Email not exist');

//     await prisma.usuario.update({
//       where: {
//         id: user.id,
//       },
//       data: {
//         estaActivo: true,
//       },
//     });
//   };

//   public refreshAccess = async (
//     req: Request,
//     res: Response,
//     next: NextFunction,
//   ) => {
//     try {
//       const refresh_token = req.cookies.refresh_token as string;

//       const decoded = await JWTGenerator.validateToken<{ sub: string }>(
//         refresh_token,
//         'refreshToken',
//       );

//       const message = 'Could not refresh access token';

//       if (!decoded || !decoded.sub) {
//         console.log('Token validation failed or returned null.');
//         return next(CustomError.forbidden(message));
//       }

//       const userId = parseInt(decoded.sub, 10);
//       if (isNaN(userId)) {
//         return next(CustomError.forbidden(message));
//       }

//       const user = await prisma.usuario.findFirst({
//         where: {
//           id: userId,
//           estaActivo: true,
//         },
//       });

//       if (!user) {
//         return next(CustomError.forbidden(message));
//       }

//       const access_token = await JWTGenerator.generateToken(
//         { sub: user.id },
//         'accessToken',
//         { expiresIn: `${envs.ACCESS_TOKEN_EXPIRES_IN}m` },
//       );

//       res.cookie(
//         'access_token',
//         access_token,
//         AuthService.accessTokenCookieOptions,
//       );
//       res.cookie('logged_in', true, {
//         ...AuthService.accessTokenCookieOptions,
//         httpOnly: false,
//       });
      
//       res.status(200).json({
//         status: 'success',
//         access_token,
//       });
//     } catch (err: any) {
//       console.error('Error in refreshAccess:', err);
//       next(err);
//     }
//   };
// }
