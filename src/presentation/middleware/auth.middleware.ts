import { NextFunction, Request, Response } from "express";
import { JWTGenerator } from "../../config/jwt.adapter";
import { CustomError } from "../../domain/errors/custom.error";

// Extender la interfaz Request para incluir información del usuario
interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    sub: string;
  };
}

export class AuthMiddleware {
  static readonly validateJwt = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) => {
    let access_token: string | undefined;

    if (req.headers.authorization?.startsWith("Bearer ")) {
      access_token = req.headers.authorization.split(" ")[1];
    } else if (req.cookies && (req.cookies as any).access_token) {
      // Proteger acceso cuando no exista cookie-parser o no haya cookies
      access_token = (req.cookies as any).access_token;
    }

    if (!access_token) {
      return next(CustomError.unauthorized("You are not logged in"));
    }

    try {
      const decoded = JWTGenerator.validateToken<{ sub: string }>(
        access_token,
        "accessToken"
      );

      if (!decoded) {
        return res
          .status(401)
          .json({ error: "Token inválido o expirado", code: "TOKEN_INVALID" });
      }

      const userId = Number(decoded.sub);
      if (isNaN(userId)) {
        return res
          .status(401)
          .json({ error: "ID de usuario inválido en el token" });
      }

      // Agregar información del usuario a la request
      req.user = {
        id: userId,
        sub: decoded.sub,
      };

      next();
    } catch (error) {
      // Suppress stack trace for expected errors like token expiration
      if ((error as any)?.name === "TokenExpiredError") {
        // console.log("Token expired"); // Optional: log a simple message or nothing
        return res
          .status(401)
          .json({ error: "Token expirado", code: "TOKEN_EXPIRED" });
      }
      console.log(error);
      return res.status(401).json({ error: "No autorizado" });
    }
  };

  // Método estático para extraer el userId de la request sin validación completa
  static readonly extractUserId = (req: Request): number | null => {
    console.log("Authorization header:", req.headers.authorization);
    console.log(
      "Cookie access_token:",
      req.cookies ? req.cookies.access_token : undefined
    );
    try {
      let access_token: string | undefined;

      if (req.headers.authorization?.startsWith("Bearer ")) {
        access_token = req.headers.authorization.split(" ")[1];
      } else if (req.cookies && (req.cookies as any).access_token) {
        // Evitar TypeError cuando req.cookies es undefined
        access_token = (req.cookies as any).access_token;
      }

      if (!access_token) {
        return null;
      }

      const decoded = JWTGenerator.validateToken<{ sub: string }>(
        access_token,
        "accessToken"
      );
      if (!decoded) {
        return null;
      }
      const userId = Number(decoded.sub);
      return isNaN(userId) ? null : userId;
    } catch (error) {
      console.log("Error extracting user ID:", error);
      return null;
    }
  };
}
