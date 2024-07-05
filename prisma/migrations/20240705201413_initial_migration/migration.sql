-- CreateTable
CREATE TABLE "Empresa" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "bdsap" TEXT NOT NULL,
    "ipsap" TEXT NOT NULL,
    "activo" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Empresa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Usuario" (
    "id" SERIAL NOT NULL,
    "username" VARCHAR(30) NOT NULL,
    "password" VARCHAR(500) NOT NULL,
    "nit" VARCHAR(12) NOT NULL,
    "nombre_empresa" VARCHAR(50),
    "correo_electronico" VARCHAR(75) NOT NULL,
    "nombres" VARCHAR(50) NOT NULL,
    "apellidos" VARCHAR(50) NOT NULL,
    "telefono" VARCHAR(12) NOT NULL,
    "celular" VARCHAR(12) NOT NULL,
    "estado" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" INTEGER,
    "update_by" INTEGER,
    "rollId" INTEGER NOT NULL,
    "parentId" INTEGER,
    "correo_validado" BOOLEAN NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Roll" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "estodo" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Roll_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tipo_socios" (
    "id" SERIAL NOT NULL,
    "nombres" VARCHAR(100) NOT NULL,
    "activo" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tipo_socios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SocioNegocio" (
    "id" SERIAL NOT NULL,
    "nit" VARCHAR(12) NOT NULL,
    "nombre_alias" VARCHAR(50) NOT NULL,
    "razon_social" VARCHAR(50) NOT NULL,
    "correo_electronico" VARCHAR(60) NOT NULL,
    "direccion_fisica" TEXT NOT NULL,
    "telefono" VARCHAR(15) NOT NULL,
    "telefono_empresa" VARCHAR(15) NOT NULL,
    "direccion_entrega" TEXT NOT NULL,
    "correlativo" VARCHAR(12) NOT NULL,
    "conf_pais_id" INTEGER,
    "conf_depatamento_id" INTEGER,
    "conf_municipio_id" INTEGER,
    "conf_comunidad_id" INTEGER,
    "com_vendedor_id" INTEGER,
    "com_plazo_credito_id" INTEGER,
    "com_lista_precio_id" INTEGER,
    "com_puesto_id" INTEGER,
    "empresa_id" INTEGER NOT NULL,
    "estado" BOOLEAN,
    "tipo_cliente_id" INTEGER,
    "geopocision" VARCHAR(100),
    "vendedor_cod_sap" INTEGER,
    "sync" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdById" INTEGER,
    "updatedById" INTEGER,
    "origen" TEXT NOT NULL,
    "dpi" TEXT NOT NULL,
    "nombre_solicitante" TEXT NOT NULL,
    "nombre_transferencia" TEXT NOT NULL,
    "nombre_cheque" TEXT NOT NULL,
    "numero_cuenta" TEXT NOT NULL,
    "tipo_socios_id" INTEGER NOT NULL,

    CONSTRAINT "SocioNegocio_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "com_documento_clientes" (
    "id" SERIAL NOT NULL,
    "socioNegocioId" INTEGER NOT NULL,
    "path" VARCHAR(150) NOT NULL,
    "nombre" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_by" INTEGER,
    "sync" BOOLEAN,

    CONSTRAINT "com_documento_clientes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tipo_moneda" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "abreviatura" TEXT NOT NULL,
    "simbolo" TEXT NOT NULL,
    "activo" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tipo_moneda_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pais" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "activo" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Pais_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Banco" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "activo" BOOLEAN NOT NULL,
    "paisId" INTEGER NOT NULL,

    CONSTRAINT "Banco_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_UsuarioTocom_documento_clientes" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Roll_nombre_key" ON "Roll"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "_UsuarioTocom_documento_clientes_AB_unique" ON "_UsuarioTocom_documento_clientes"("A", "B");

-- CreateIndex
CREATE INDEX "_UsuarioTocom_documento_clientes_B_index" ON "_UsuarioTocom_documento_clientes"("B");

-- AddForeignKey
ALTER TABLE "Usuario" ADD CONSTRAINT "Usuario_rollId_fkey" FOREIGN KEY ("rollId") REFERENCES "Roll"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Usuario" ADD CONSTRAINT "Usuario_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SocioNegocio" ADD CONSTRAINT "SocioNegocio_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SocioNegocio" ADD CONSTRAINT "SocioNegocio_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SocioNegocio" ADD CONSTRAINT "SocioNegocio_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "Empresa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SocioNegocio" ADD CONSTRAINT "SocioNegocio_tipo_socios_id_fkey" FOREIGN KEY ("tipo_socios_id") REFERENCES "tipo_socios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "com_documento_clientes" ADD CONSTRAINT "com_documento_clientes_socioNegocioId_fkey" FOREIGN KEY ("socioNegocioId") REFERENCES "SocioNegocio"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Banco" ADD CONSTRAINT "Banco_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "Pais"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UsuarioTocom_documento_clientes" ADD CONSTRAINT "_UsuarioTocom_documento_clientes_A_fkey" FOREIGN KEY ("A") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UsuarioTocom_documento_clientes" ADD CONSTRAINT "_UsuarioTocom_documento_clientes_B_fkey" FOREIGN KEY ("B") REFERENCES "com_documento_clientes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
