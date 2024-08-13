import { Response, CookieOptions, NextFunction, Request } from 'express';
import fs from 'fs';
import Hoga from 'hogan.js';
import { signToken } from './user.service';
import { CustomError } from '../../domain/errors/custom.error';
import { envs } from '../../config/envs';
import { SiginUserDto } from '../../domain/dtos/auth/sigin-user.dto';
import { LoginUserDto } from '../../domain/dtos/auth/login-user.dto';
import { bcryptAdpter } from '../../config/bcryp.adapter';
import { JWTGenerator } from '../../config/jwt.adapter';
import { authPaths } from '../../ts/paths/sap/auth/eAuthPaths';
import { prisma } from "../../data/postgres";
import { PrismaClient } from "@prisma/client";
import { UserEntity } from '../../domain/entities/user/user.entity';
import { EmailService } from '../services/email.service';


const prismadb = PrismaClient;

export class AuthService {
  constructor(private readonly emailService: EmailService) {}

  static accessTokenCookieOptions: CookieOptions = {
    expires: new Date(Date.now() + envs.ACCESS_TOKEN_EXPIRES_IN * 60 * 1000),
    maxAge: envs.ACCESS_TOKEN_EXPIRES_IN * 60 * 1000,
    httpOnly: true,
    sameSite: 'lax',
  };

  static refreshTokenCookieOptions: CookieOptions = {
    expires: new Date(Date.now() + envs.REFRESH_TOKEN_EXPIRES_IN * 60 * 1000),
    maxAge: envs.REFRESH_TOKEN_EXPIRES_IN * 60 * 1000,
    httpOnly: true,
    sameSite: 'lax',
  };

  public registerUser = async (
    registerUserDto: SiginUserDto,
    next: NextFunction,
  ) => {
    try {
      const emailExist = await prisma.users.findFirst({
        where: {
          email: registerUserDto.email,
        },
      });
      console.log("El usuario es..." + emailExist);
      const userNameExist = await prisma.users.findFirst({
        where: {
          userName: registerUserDto.userName,
        },
      });

      // if (emailExist != null) throw CustomError.badRequest('User Email already exist');
      // if (userNameExist)
      //   throw CustomError.badRequest('User Name already exist');

      const user = registerUserDto;

      user.password = bcryptAdpter.hash(registerUserDto.password);

      const newUser = await prisma.users.create({
        data: {
          userName: user.userName,
          email: user.email,
          password: user.password,
          roleId: user.roleId,
        },
      });

      const { password, ...rest } = UserEntity.fromObject(newUser);

      const { access_token, refresh_token } = await signToken(rest);

      if (!access_token)
        throw CustomError.internalServer('Error while creating JWT');

      return {
        status: 'success',
        user: { ...rest },
        token: access_token,
      };
    } catch (error) {
      throw CustomError.internalServer(`${error}`);
      next(error);
    }
  };

  

  public loginUser = async (loginUserDto: LoginUserDto, res: Response) => {
    const existUser = await prisma.users.findFirst({
      where: {
        email: loginUserDto.email,
      },
      include: {
        role: true,
      },
    });

    if (!existUser) throw CustomError.badRequest('User does not exist here!');

    const isMatch = bcryptAdpter.compare(
      loginUserDto.password,
      existUser.password,
    );

    if (!isMatch) throw CustomError.badRequest('La contraseña no es valida');

    const { password, ...userProperties } = UserEntity.fromObject(existUser);

    const { access_token, refresh_token } = await signToken(existUser);

    res.cookie(
      'access_token',
      access_token,
      AuthService.accessTokenCookieOptions,
    );
    res.cookie(
      'refresh_token',
      refresh_token,
      AuthService.refreshTokenCookieOptions,
    );
    res.cookie('logged_in', true, {
      ...AuthService.accessTokenCookieOptions,
      httpOnly: false,
    });

    if (!access_token)
      throw CustomError.internalServer('Error while creating JWT');

    return {
      status: 'success',
      user: userProperties,
      token: access_token,
    };
  };

  private sendEmailValidationLink = async (email: string) => {
    const { access_token, refresh_token } = await signToken({
      email,
    });

    if (!access_token) throw CustomError.internalServer('Error getting jwt');

    const link = `${envs.WEBSERVICE_URL}${authPaths.auth}/email-token/${access_token}`;
    const template = fs.readFileSync(
      'src/views/verificationEmail.hjs',
      'utf-8',
    );
    const html = Hoga.compile(template);

    const optionsToSendEmail = {
      from: envs.MAILER_USER,
      to: email,
      subject: 'Validate your email',
      htmlBody: html.render({ link: link }),
    };

    console.table({
      from: optionsToSendEmail.from,
      to: optionsToSendEmail.to,
      subject: optionsToSendEmail.subject,
    });

    const isSent = await this.emailService.sendEmail(optionsToSendEmail);

    if (!isSent) {
      console.error('Error sending validation email -------------');
      throw CustomError.internalServer('Error sending email');
    }

    return true;
  };

  public validateEmail = async (token: string) => {
    const decoded = await JWTGenerator.validateToken<{
      sub: string;
      email: string;
    }>(token, 'refreshToken');

    if (!decoded) throw CustomError.unauthorized('Token invalido');

    const { email } = decoded;
    if (!email) throw CustomError.internalServer('Email not in token');

    const user = await prisma.users.findFirst({
      where: {
        email,
      },
    });

    if (!user) throw CustomError.internalServer('Email not exist');

    await prisma.users.update({
      where: {
        id: user.id,
      },
      data: {
        isValidated: true,
      },
    });
  };

  public refreshAccess = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const refresh_token = req.cookies.refresh_token as string;

      const decoded = await JWTGenerator.validateToken<{ sub: string }>(
        refresh_token,
        'refreshToken',
      );

      const message = 'Could not refresh access token';

      if (!decoded || !decoded.sub) {
        console.log('Token validation failed or returned null.');
        return next(CustomError.forbidden(message));
      }

      const userId = parseInt(decoded.sub, 10);
      if (isNaN(userId)) {
        return next(CustomError.forbidden(message));
      }

      const user = await prisma.users.findFirst({
        where: {
          id: userId,
          isActive: true,
        },
      });

      if (!user) {
        return next(CustomError.forbidden(message));
      }

      const access_token = await JWTGenerator.generateToken(
        { sub: user.id },
        'accessToken',
        { expiresIn: `${envs.ACCESS_TOKEN_EXPIRES_IN}m` },
      );

      res.cookie(
        'access_token',
        access_token,
        AuthService.accessTokenCookieOptions,
      );
      res.cookie('logged_in', true, {
        ...AuthService.accessTokenCookieOptions,
        httpOnly: false,
      });
      
      res.status(200).json({
        status: 'success',
        access_token,
      });
    } catch (err: any) {
      console.error('Error in refreshAccess:', err);
      next(err);
    }
  };
}
