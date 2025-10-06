# Instrucciones para aplicar los campos de auditoría a DetalleOrden

## Pasos para completar la implementación:

### 1. Generar y aplicar la migración de Prisma

```bash
cd backend_laCarreta
npx prisma migrate dev --name add_audit_fields_to_detalle_orden
npx prisma generate
```

### 2. Descomenta los campos en el datasource

Después de aplicar la migración, descomenta las siguientes líneas en:
`src/infrastructure/datasource/detalleOrden.datasource.impl.ts`

**En el método `create`:**

```typescript
// createdBy: createDetalleOrdenDto.createdBy, // <-- Descomenta esta línea
```

**En el método `updatedById`:**

```typescript
// updatedBy, // <-- Descomenta esta línea
```

**En el método `copyLastPedidoDetalles`:**

```typescript
// createdBy: usuarioId, // <-- Descomenta esta línea
```

### 3. Verifica que los cambios funcionen

- Crea un nuevo detalle de orden y verifica que se guarde el `createdBy`
- Actualiza un detalle existente y verifica que se guarde el `updatedBy`
- Los campos `createdAt` y `updatedAt` se manejan automáticamente por Prisma

### 4. Funcionalidad implementada

#### Campos agregados:

- ✅ `createdAt`: Se establece automáticamente al crear
- ✅ `updatedAt`: Se actualiza automáticamente al modificar
- ✅ `createdBy`: Se establece con el ID del usuario que crea el detalle
- ✅ `updatedBy`: Se establece con el ID del usuario que modifica el detalle

#### Endpoints actualizados:

- ✅ `POST /detalle/pedido/create` - Incluye `createdBy`
- ✅ `PUT /detalle/pedido/actualizar/:pedidoId/:id` - Incluye `updatedBy`
- ✅ `POST /detalle/pedido/copiar-ultimo` - Incluye `createdBy`

#### Middleware de autenticación:

- ✅ `AuthMiddleware.extractUserId()` - Extrae el ID del usuario del token JWT
- ✅ Soporte para tokens en headers Authorization y cookies

### 5. Ejemplo de uso

Cuando un usuario autenticado crea o modifica un detalle de orden:

```json
// Respuesta incluirá los campos de auditoría
{
  "id": 123,
  "pedidoId": 456,
  "productoId": 789,
  "cantidad": 10,
  "precio": 15.5,
  "createdAt": "2025-10-06T10:30:00.000Z",
  "updatedAt": "2025-10-06T10:30:00.000Z",
  "createdBy": 1,
  "updatedBy": null
}
```

### 6. Beneficios implementados

- 🔍 **Trazabilidad completa**: Sabes quién y cuándo se creó/modificó cada detalle
- 👤 **Auditoría de usuarios**: Rastreo de todas las acciones por usuario
- 📊 **Historial de cambios**: Timestamp automático de todas las operaciones
- 🔒 **Seguridad**: Validación de tokens JWT para identificar usuarios

¡La implementación está lista! Solo falta ejecutar la migración de Prisma y descomenta los campos.
