/*
  Warnings:

  - You are about to drop the column `created_by` on the `SocioNegocio` table. All the data in the column will be lost.
  - You are about to drop the column `created_by` on the `com_documento_clientes` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "SocioNegocio" DROP COLUMN "created_by";

-- AlterTable
ALTER TABLE "com_documento_clientes" DROP COLUMN "created_by";

-- CreateTable
CREATE TABLE "Usuario" (
    "id" SERIAL NOT NULL,
    "username" VARCHAR(30) NOT NULL,
    "nit" VARCHAR(12) NOT NULL,
    "nombre_empresa" VARCHAR(50) NOT NULL,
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

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_UsuarioTocom_documento_clientes" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_SocioNegocioToUsuario" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_UsuarioTocom_documento_clientes_AB_unique" ON "_UsuarioTocom_documento_clientes"("A", "B");

-- CreateIndex
CREATE INDEX "_UsuarioTocom_documento_clientes_B_index" ON "_UsuarioTocom_documento_clientes"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_SocioNegocioToUsuario_AB_unique" ON "_SocioNegocioToUsuario"("A", "B");

-- CreateIndex
CREATE INDEX "_SocioNegocioToUsuario_B_index" ON "_SocioNegocioToUsuario"("B");

-- AddForeignKey
ALTER TABLE "_UsuarioTocom_documento_clientes" ADD CONSTRAINT "_UsuarioTocom_documento_clientes_A_fkey" FOREIGN KEY ("A") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UsuarioTocom_documento_clientes" ADD CONSTRAINT "_UsuarioTocom_documento_clientes_B_fkey" FOREIGN KEY ("B") REFERENCES "com_documento_clientes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_SocioNegocioToUsuario" ADD CONSTRAINT "_SocioNegocioToUsuario_A_fkey" FOREIGN KEY ("A") REFERENCES "SocioNegocio"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_SocioNegocioToUsuario" ADD CONSTRAINT "_SocioNegocioToUsuario_B_fkey" FOREIGN KEY ("B") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;
