import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../data/postgres';

interface CustomRequest extends Request {
  usuarioId?: number; 
}

const verificarPermisos = (opcionRuta: string) => {
  return async (req: CustomRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.usuarioId) {
        return res.status(401).json({ message: 'Usuario no autenticado' });
      }

      const usuarioId = req.usuarioId;

      const resultado = await prisma.asignar_role_modulo_opcion_permiso.findMany({
        where: {
          Role: {
            usuarios: {
              some: {
                id: usuarioId,
              },
            },
          },
          opcion: {
            ruta: opcionRuta,
          },
        },
      });

      if (resultado.length > 0) {
        next();
      } else {
        return res.status(403).json({ message: 'No tienes permiso para acceder a esta ruta.' });
      }
    } catch (error) {
      console.error('Error al verificar permisos', error);
      return res.status(500).json({ message: 'Error del servidor' });
    }
  };
};

export default verificarPermisos;
