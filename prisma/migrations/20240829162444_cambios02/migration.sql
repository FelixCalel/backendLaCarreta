-- CreateTable
CREATE TABLE "Pais" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Pais_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "deudores" (
    "id" SERIAL NOT NULL,
    "correlativo" TEXT NOT NULL,
    "nit" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "direccionEntrega" TEXT NOT NULL,
    "plazoCredito" INTEGER NOT NULL,
    "listaPrecioPrincipal" INTEGER,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "empresaId" INTEGER,
    "paisId" INTEGER,

    CONSTRAINT "deudores_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Empresa" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "alias" TEXT NOT NULL,
    "nit" TEXT NOT NULL,
    "baseDatos" TEXT NOT NULL,
    "ipBaseDatos" TEXT NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Empresa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tiendas" (
    "id" SERIAL NOT NULL,
    "deudorId" INTEGER NOT NULL,
    "usuarioCreacionId" INTEGER,
    "usuarioActualizacionId" INTEGER,
    "usuarioEliminacionId" INTEGER,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "imagen" TEXT,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tiendas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rutas" (
    "id" SERIAL NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "rutas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "informacion_contacto" (
    "id" SERIAL NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "informacion_contacto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "telefonos" (
    "id" SERIAL NOT NULL,
    "contactoId" INTEGER NOT NULL,
    "numeroTelefono" INTEGER NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "telefonos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "direcciones" (
    "id" SERIAL NOT NULL,
    "contactoId" INTEGER,
    "tiendaId" INTEGER,
    "ciudadId" INTEGER NOT NULL,
    "direccionLinea1" TEXT NOT NULL,
    "direccionLinea2" TEXT,
    "direccionLinea3" TEXT,
    "latitud" DOUBLE PRECISION,
    "longitud" DOUBLE PRECISION,
    "codigoPostal" INTEGER,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "direcciones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "estados" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "estados_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ciudades" (
    "id" SERIAL NOT NULL,
    "estadoId" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ciudades_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pedidos" (
    "id" SERIAL NOT NULL,
    "usuarioId" INTEGER,
    "usuarioCreacionId" INTEGER NOT NULL,
    "fechaPedido" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "totalMonto" DECIMAL(10,2) NOT NULL,
    "estado" TEXT NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pedidos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "detalles_orden" (
    "id" SERIAL NOT NULL,
    "pedidoId" INTEGER NOT NULL,
    "productoId" INTEGER NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "precio" DECIMAL(10,2) NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "empresaId" INTEGER,
    "faseId" INTEGER,
    "usuarioAceptacionId" INTEGER,
    "usuarioCreacionId" INTEGER,
    "usuarioEliminacionId" INTEGER,
    "usuarioActualizacionId" INTEGER,
    "eliminadoEn" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "detalles_orden_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "progresos" (
    "id" SERIAL NOT NULL,
    "fase" TEXT NOT NULL,
    "documento" TEXT NOT NULL,
    "comentario" TEXT NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "progresos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "listas_precios" (
    "id" SERIAL NOT NULL,
    "usuarioId" INTEGER,
    "idLista" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "listas_precios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "precios_productos" (
    "id" SERIAL NOT NULL,
    "listaPrecioId" INTEGER NOT NULL,
    "productoId" INTEGER NOT NULL,
    "asignadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "asignadoPor" TEXT,
    "precio" DOUBLE PRECISION NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "precios_productos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "productos" (
    "id" SERIAL NOT NULL,
    "categoriaId" INTEGER,
    "usuarioId" INTEGER,
    "nombre" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "codigoAlmacen" TEXT NOT NULL,
    "imagenPrincipal" TEXT,
    "cantidadDisponible" INTEGER NOT NULL,
    "congelado" BOOLEAN NOT NULL,
    "itemInventario" BOOLEAN NOT NULL,
    "estaActivo" BOOLEAN NOT NULL,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "productos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "descripciones_productos" (
    "id" SERIAL NOT NULL,
    "productoId" INTEGER NOT NULL,
    "descripcion" TEXT NOT NULL,
    "descripcion1" TEXT,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "descripciones_productos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categorias" (
    "id" SERIAL NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "categorias_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "permisos" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "permisos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "roles" (
    "id" SERIAL NOT NULL,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuarios" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "contrasena" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "firebase_uid" TEXT NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "correoValidado" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_RutaTienda" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE INDEX "deudores_correlativo_id_idx" ON "deudores"("correlativo", "id");

-- CreateIndex
CREATE UNIQUE INDEX "deudores_id_listaPrecioPrincipal_key" ON "deudores"("id", "listaPrecioPrincipal");

-- CreateIndex
CREATE INDEX "tiendas_id_nombre_idx" ON "tiendas"("id", "nombre");

-- CreateIndex
CREATE UNIQUE INDEX "tiendas_id_usuarioCreacionId_deudorId_key" ON "tiendas"("id", "usuarioCreacionId", "deudorId");

-- CreateIndex
CREATE INDEX "rutas_id_nombre_idx" ON "rutas"("id", "nombre");

-- CreateIndex
CREATE UNIQUE INDEX "rutas_id_usuarioId_key" ON "rutas"("id", "usuarioId");

-- CreateIndex
CREATE INDEX "informacion_contacto_usuarioId_idx" ON "informacion_contacto"("usuarioId");

-- CreateIndex
CREATE UNIQUE INDEX "informacion_contacto_id_usuarioId_key" ON "informacion_contacto"("id", "usuarioId");

-- CreateIndex
CREATE UNIQUE INDEX "telefonos_numeroTelefono_key" ON "telefonos"("numeroTelefono");

-- CreateIndex
CREATE INDEX "telefonos_contactoId_idx" ON "telefonos"("contactoId");

-- CreateIndex
CREATE INDEX "direcciones_id_creadoEl_idx" ON "direcciones"("id", "creadoEl");

-- CreateIndex
CREATE UNIQUE INDEX "direcciones_id_contactoId_tiendaId_ciudadId_key" ON "direcciones"("id", "contactoId", "tiendaId", "ciudadId");

-- CreateIndex
CREATE UNIQUE INDEX "estados_id_nombre_key" ON "estados"("id", "nombre");

-- CreateIndex
CREATE INDEX "ciudades_id_nombre_idx" ON "ciudades"("id", "nombre");

-- CreateIndex
CREATE UNIQUE INDEX "ciudades_id_estadoId_nombre_key" ON "ciudades"("id", "estadoId", "nombre");

-- CreateIndex
CREATE INDEX "pedidos_usuarioId_idx" ON "pedidos"("usuarioId");

-- CreateIndex
CREATE INDEX "detalles_orden_pedidoId_productoId_idx" ON "detalles_orden"("pedidoId", "productoId");

-- CreateIndex
CREATE INDEX "progresos_id_idx" ON "progresos"("id");

-- CreateIndex
CREATE UNIQUE INDEX "listas_precios_idLista_key" ON "listas_precios"("idLista");

-- CreateIndex
CREATE INDEX "listas_precios_idLista_id_idx" ON "listas_precios"("idLista", "id");

-- CreateIndex
CREATE UNIQUE INDEX "precios_productos_listaPrecioId_key" ON "precios_productos"("listaPrecioId");

-- CreateIndex
CREATE UNIQUE INDEX "precios_productos_productoId_key" ON "precios_productos"("productoId");

-- CreateIndex
CREATE INDEX "precios_productos_listaPrecioId_productoId_idx" ON "precios_productos"("listaPrecioId", "productoId");

-- CreateIndex
CREATE UNIQUE INDEX "productos_codigo_key" ON "productos"("codigo");

-- CreateIndex
CREATE INDEX "productos_categoriaId_id_idx" ON "productos"("categoriaId", "id");

-- CreateIndex
CREATE UNIQUE INDEX "productos_id_categoriaId_usuarioId_nombre_key" ON "productos"("id", "categoriaId", "usuarioId", "nombre");

-- CreateIndex
CREATE INDEX "descripciones_productos_productoId_idx" ON "descripciones_productos"("productoId");

-- CreateIndex
CREATE UNIQUE INDEX "categorias_id_nombre_usuarioId_key" ON "categorias"("id", "nombre", "usuarioId");

-- CreateIndex
CREATE UNIQUE INDEX "permisos_nombre_key" ON "permisos"("nombre");

-- CreateIndex
CREATE INDEX "permisos_nombre_idx" ON "permisos"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_firebase_uid_key" ON "usuarios"("firebase_uid");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_nombre_correo_key" ON "usuarios"("nombre", "correo");

-- CreateIndex
CREATE UNIQUE INDEX "_RutaTienda_AB_unique" ON "_RutaTienda"("A", "B");

-- CreateIndex
CREATE INDEX "_RutaTienda_B_index" ON "_RutaTienda"("B");

-- AddForeignKey
ALTER TABLE "deudores" ADD CONSTRAINT "deudores_empresaId_fkey" FOREIGN KEY ("empresaId") REFERENCES "Empresa"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "deudores" ADD CONSTRAINT "deudores_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "Pais"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "deudores" ADD CONSTRAINT "deudores_listaPrecioPrincipal_fkey" FOREIGN KEY ("listaPrecioPrincipal") REFERENCES "precios_productos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tiendas" ADD CONSTRAINT "tiendas_deudorId_fkey" FOREIGN KEY ("deudorId") REFERENCES "deudores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "telefonos" ADD CONSTRAINT "telefonos_contactoId_fkey" FOREIGN KEY ("contactoId") REFERENCES "informacion_contacto"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "direcciones" ADD CONSTRAINT "direcciones_contactoId_fkey" FOREIGN KEY ("contactoId") REFERENCES "informacion_contacto"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "direcciones" ADD CONSTRAINT "direcciones_tiendaId_fkey" FOREIGN KEY ("tiendaId") REFERENCES "tiendas"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "direcciones" ADD CONSTRAINT "direcciones_ciudadId_fkey" FOREIGN KEY ("ciudadId") REFERENCES "ciudades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ciudades" ADD CONSTRAINT "ciudades_estadoId_fkey" FOREIGN KEY ("estadoId") REFERENCES "estados"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detalles_orden" ADD CONSTRAINT "detalles_orden_empresaId_fkey" FOREIGN KEY ("empresaId") REFERENCES "Empresa"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detalles_orden" ADD CONSTRAINT "detalles_orden_pedidoId_fkey" FOREIGN KEY ("pedidoId") REFERENCES "pedidos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detalles_orden" ADD CONSTRAINT "detalles_orden_faseId_fkey" FOREIGN KEY ("faseId") REFERENCES "progresos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detalles_orden" ADD CONSTRAINT "detalles_orden_productoId_fkey" FOREIGN KEY ("productoId") REFERENCES "productos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "precios_productos" ADD CONSTRAINT "precios_productos_listaPrecioId_fkey" FOREIGN KEY ("listaPrecioId") REFERENCES "listas_precios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "precios_productos" ADD CONSTRAINT "precios_productos_productoId_fkey" FOREIGN KEY ("productoId") REFERENCES "productos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "productos" ADD CONSTRAINT "productos_categoriaId_fkey" FOREIGN KEY ("categoriaId") REFERENCES "categorias"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "descripciones_productos" ADD CONSTRAINT "descripciones_productos_productoId_fkey" FOREIGN KEY ("productoId") REFERENCES "productos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RutaTienda" ADD CONSTRAINT "_RutaTienda_A_fkey" FOREIGN KEY ("A") REFERENCES "rutas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RutaTienda" ADD CONSTRAINT "_RutaTienda_B_fkey" FOREIGN KEY ("B") REFERENCES "tiendas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
