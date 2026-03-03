import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../../../data/postgres";
import { firebaseAdmin } from "../../../config/firebase.config";
import { JWTGenerator } from "../../../config/jwt.adapter";
import { RecaptchaService } from "../../../infrastructure/services/recaptcha.service";

type JwtUserClaims = {
  sub: string;
  roleId: number;
  name?: string | null;
  email?: string | null;
};

const dedup = <T, K extends keyof T>(arr: T[], key: K) => {
  const seen = new Set<any>();
  return arr.filter((item) => {
    const v = (item as any)[key];
    if (seen.has(v)) return false;
    seen.add(v);
    return true;
  });
};

async function getPermissionsForRole(roleId: number) {
  const rows = await prisma.asignar_role_modulo_opcion_permiso.findMany({
    where: { role_id: roleId },
    include: {
      modulo: { select: { id: true, nombre: true, ruta: true } },
      opcion: { select: { id: true, nombre: true, ruta: true } },
      permiso: { select: { id: true, nombre: true } },
    },
  });

  const modules = dedup(
    rows.filter((r) => r.modulo?.ruta).map((r) => r.modulo!),
    "id"
  );

  const options = dedup(
    rows.filter((r) => r.opcion?.ruta).map((r) => r.opcion!),
    "id"
  );

  const perms = Array.from(
    new Set(rows.map((r) => r.permiso?.nombre).filter(Boolean))
  ) as string[];

  const allRoutes = [
    ...modules.map((m) => m.ruta).filter(Boolean),
    ...options.map((o) => o.ruta).filter(Boolean),
  ] as string[];

  // [FIX] Ensure role 2 (Usuario) always has access to /pedido since logic in HomePage depends on it
  if (roleId === 2) {
    allRoutes.push("/pedido");
  }

  const routes = Array.from(
    new Set(
      allRoutes.map((ruta) => {
        const parts = ruta.split("/").filter(Boolean);
        return parts.length > 0 ? `/${parts[0]}` : ruta;
      })
    )
  );

  const hasAdminRoutes = allRoutes.some(
    (ruta) =>
      ruta.toLowerCase().includes("/admin") ||
      ruta.toLowerCase().startsWith("admin")
  );

  const isSystemAdminRole = roleId >= 1 && roleId <= 10;

  const hasAdminAccess = hasAdminRoutes || isSystemAdminRole;

  return { modules, options, perms, routes, hasAdminAccess };
}

export const authController = {
  login: async (req: Request, res: Response) => {
    try {
      const { username, password, captchaToken } = req.body;
      if (!username || !password) {
        return res
          .status(400)
          .json({ error: "username y password son requeridos" });
      }

      if (captchaToken) {
        const recaptchaService = new RecaptchaService();
        const assessment = await recaptchaService.createAssessment(captchaToken);

        if (!assessment.valid) {
          return res.status(400).json({ error: "Verificación de seguridad fallida (Token inválido)." });
        }

        if ((assessment.score ?? 0) < 0.5) {
          return res.status(400).json({ error: `Verificación de seguridad fallida (Puntuación baja: ${assessment.score}).` });
        }
      }

      const user = await prisma.usuario.findFirst({
        where: {
          estaActivo: true,
          OR: [{ correo: username }, { nombre: username }],
        },
        select: {
          id: true,
          roleId: true,
          nombre: true,
          correo: true,
          contrasena: true,
          avatar: true,
          rutas: { select: { id: true, nombre: true } },
          roles: { select: { id: true, nombre: true, estado: true } },
        },
      });

      if (!user)
        return res.status(401).json({ error: "Credenciales inválidas" });

      const ok = await bcrypt.compare(password, user.contrasena);
      if (!ok) return res.status(401).json({ error: "Credenciales inválidas" });

      const claims: JwtUserClaims = {
        sub: String(user.id),
        roleId: user.roleId,
        name: user.nombre,
        email: user.correo ?? undefined,
      };

      const accessToken = JWTGenerator.generateToken(claims, "accessToken", {
        expiresIn: "1d",
      });
      const refreshToken = JWTGenerator.generateToken(
        { sub: String(user.id), roleId: user.roleId },
        "refreshToken",
        { expiresIn: "365d" }
      );

      const permissions = await getPermissionsForRole(user.roleId);

      return res.json({
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          roleId: user.roleId,
          nombre: user.nombre,
          correo: user.correo,
          avatar: user.avatar,
          rutas: user.rutas,
          role: user.roles,
        },
        permissions,
      });
    } catch (err) {
      console.error("[login] error:", err);
      return res.status(500).json({ error: "Error interno" });
    }
  },

  loginWithFirebase: async (req: Request, res: Response) => {
    try {
      const { idToken } = req.body;
      if (!idToken) {
        return res.status(400).json({ error: "idToken es requerido" });
      }
      try {
        console.log("[loginWithFirebase] Verificando ID token...");
      } catch { }
      const decoded = await firebaseAdmin.auth().verifyIdToken(idToken);
      const uid = decoded.uid;

      const user = await prisma.usuario.findFirst({
        where: { firebase_uid: uid, estaActivo: true },
        select: {
          id: true,
          roleId: true,
          nombre: true,
          correo: true,
          avatar: true,
          roles: { select: { id: true, nombre: true, estado: true } },
        },
      });

      if (!user) {
        return res
          .status(401)
          .json({ error: "Usuario no registrado/activo en el sistema." });
      }

      const claims: JwtUserClaims = {
        sub: String(user.id),
        roleId: user.roleId,
        name: user.nombre,
        email: user.correo ?? undefined,
      };

      const accessToken = JWTGenerator.generateToken(claims, "accessToken", {
        expiresIn: "1d",
      });
      const refreshToken = JWTGenerator.generateToken(
        { sub: String(user.id), roleId: user.roleId },
        "refreshToken",
        { expiresIn: "365d" }
      );
      const permissions = await getPermissionsForRole(user.roleId);

      return res.json({
        accessToken,
        refreshToken,
        user: {
          ...user,
          role: user.roles,
        },
        permissions,
      });
    } catch (err) {
      console.error("[loginWithFirebase] error:", {
        message: (err as any)?.message,
        code: (err as any)?.code,
      });
      return res.status(401).json({ error: "ID Token inválido" });
    }
  },

  refreshToken: (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        return res.status(400).json({ error: "refreshToken es requerido" });
      }

      const decoded = JWTGenerator.validateToken(
        refreshToken,
        "refreshToken"
      ) as { sub?: string; roleId?: number } | null;

      if (!decoded || !decoded.sub) {
        return res.status(401).json({ error: "Refresh token no válido" });
      }

      const claims: JwtUserClaims = {
        sub: String(decoded.sub),
        roleId: decoded.roleId ?? 0,
      };

      const newAccessToken = JWTGenerator.generateToken(claims, "accessToken");
      return res.json({ accessToken: newAccessToken });
    } catch (err) {
      console.error("[refresh-token] error:", err);
      return res.status(500).json({ error: "Error interno" });
    }
  },

  me: async (req: Request, res: Response) => {
    try {
      const auth = req.headers.authorization;
      if (!auth?.startsWith("Bearer "))
        return res.status(401).json({ error: "No token" });

      const token = auth.split(" ")[1];
      const claims = JWTGenerator.validateToken<JwtUserClaims>(
        token,
        "accessToken"
      );
      if (!claims) return res.status(401).json({ error: "Token inválido" });

      const user = await prisma.usuario.findFirst({
        where: { id: Number(claims.sub) },
        select: {
          id: true,
          roleId: true,
          nombre: true,
          apellido: true,
          correo: true,
          estaActivo: true,
          avatar: true,
          telefono: true,
          paisId: true,
          rutas: { select: { id: true, nombre: true } },
          roles: { select: { id: true, nombre: true, estado: true } },
        },
      });

      if (!user) return res.status(401).json({ error: "Usuario no encontrado" });

      const permissions = await getPermissionsForRole(user.roleId);

      // Refresh token if role changed or just to be safe
      let newAccessToken = undefined;
      if (claims.roleId !== user.roleId) {
        const newClaims: JwtUserClaims = {
          sub: String(user.id),
          roleId: user.roleId,
          name: user.nombre,
          email: user.correo ?? undefined,
        };
        newAccessToken = JWTGenerator.generateToken(newClaims, "accessToken", {
          expiresIn: "1d",
        });
      }

      return res.json({
        claims,
        user: {
          ...user,
          role: user.roles,
        },
        permissions,
        token: newAccessToken,
      });
    } catch (e) {
      return res.status(500).json({ error: "Error interno" });
    }
  },

  permissions: async (req: Request, res: Response) => {
    try {
      const auth = req.headers.authorization;
      if (!auth?.startsWith("Bearer "))
        return res.status(401).json({ error: "No token" });

      const token = auth.split(" ")[1];
      const claims = JWTGenerator.validateToken<JwtUserClaims>(
        token,
        "accessToken"
      );
      if (!claims) return res.status(401).json({ error: "Token inválido" });

      const permissions = await getPermissionsForRole(claims.roleId);
      return res.json(permissions);
    } catch (e) {
      console.error("[permissions] error:", e);
      return res.status(500).json({ error: "Error interno" });
    }
  },

  publico: (_req: Request, res: Response) => {
    return res.json({ ok: true, message: "Endpoint público (sin token)" });
  },

  privado: (req: Request, res: Response) => {
    let claims: JwtUserClaims | null = null;
    const auth = req.headers.authorization;
    if (auth?.startsWith("Bearer ")) {
      const token = auth.split(" ")[1];
      claims = JWTGenerator.validateToken(
        token,
        "accessToken"
      ) as JwtUserClaims | null;
    }

    return res.json({
      ok: true,
      message: "Endpoint privado: token válido",
      claims,
    });
  },
};
