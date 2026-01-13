import { NextFunction, Request, Response } from "express";
import { JWTGenerator } from "../../config/jwt.adapter";
import { CustomError } from "../../domain/errors/custom.error";

interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    sub: string;
    roleId: number;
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
      access_token = (req.cookies as any).access_token;
    }

    if (!access_token) {
      return res.status(401).json({ error: "No authenticated" });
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

      const roleId = (decoded as any).roleId ?? 0;
      if (roleId === 0) {
        const allowedPaths = [
          "/api/login/me",
          "/api/login/permissions",
          "/api/login/refresh-token"
        ];

        const isAllowed = allowedPaths.some(p => req.originalUrl.includes(p));

        if (!isAllowed) {
          return res.status(403).json({
            error: "Cuenta pendiente de aprobación. Contacte al administrador.",
            code: "ACCOUNT_PENDING"
          });
        }
      }

      req.user = {
        id: userId,
        sub: decoded.sub,
        roleId: roleId,
      };

      next();
    } catch (error) {
      if ((error as any)?.name === "TokenExpiredError") {
        return res
          .status(401)
          .json({ error: "Token expirado", code: "TOKEN_EXPIRED" });
      }
      console.log(error);
      return res.status(401).json({ error: "No autorizado" });
    }
  };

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
