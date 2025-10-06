-- Migration: Add audit fields to DetalleOrden table
-- Date: $(date)
-- Description: Agregar campos de auditoría (createdAt, updatedAt, createdBy, updatedBy) al modelo DetalleOrden

-- Los campos ya están definidos en el schema.prisma, pero si no se han aplicado:
-- ALTER TABLE detalles_orden ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
-- ALTER TABLE detalles_orden ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
-- ALTER TABLE detalles_orden ADD COLUMN created_by INTEGER;
-- ALTER TABLE detalles_orden ADD COLUMN updated_by INTEGER;

-- Nota: Los campos ya están en el schema.prisma:
-- createdAt             DateTime?                      @default(now())
-- updatedAt             DateTime?                      @updatedAt
-- createdBy             Int?
-- updatedBy             Int?

-- Para aplicar estos cambios, ejecutar:
-- npx prisma migrate dev --name add_audit_fields_to_detalle_orden
-- npx prisma generate