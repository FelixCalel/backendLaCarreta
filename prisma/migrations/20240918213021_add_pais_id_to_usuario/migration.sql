/*
  Warnings:

  - The `estaActivo` column on the `deudores` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `Empresa` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Pais` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Empresa" DROP CONSTRAINT "Empresa_paisId_fkey";

-- DropForeignKey
ALTER TABLE "ciudades" DROP CONSTRAINT "ciudades_paisId_fkey";

-- DropForeignKey
ALTER TABLE "rutas" DROP CONSTRAINT "rutas_paisId_fkey";

-- AlterTable
ALTER TABLE "deudores" DROP COLUMN "estaActivo",
ADD COLUMN     "estaActivo" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "usuarios" ADD COLUMN     "paisId" INTEGER NOT NULL DEFAULT 1;

-- DropTable
DROP TABLE "Empresa";

-- DropTable
DROP TABLE "Pais";

-- CreateTable
CREATE TABLE "paises" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "paises_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "empresas" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "alias" TEXT NOT NULL,
    "nit" TEXT NOT NULL,
    "baseDatos" TEXT NOT NULL,
    "ipBaseDatos" TEXT NOT NULL,
    "estaActivo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEl" TIMESTAMP(3) NOT NULL,
    "paisId" INTEGER NOT NULL,

    CONSTRAINT "empresas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_UsuarioDeudores" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_UsuarioRutas" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_UsuarioDeudores_AB_unique" ON "_UsuarioDeudores"("A", "B");

-- CreateIndex
CREATE INDEX "_UsuarioDeudores_B_index" ON "_UsuarioDeudores"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_UsuarioRutas_AB_unique" ON "_UsuarioRutas"("A", "B");

-- CreateIndex
CREATE INDEX "_UsuarioRutas_B_index" ON "_UsuarioRutas"("B");

-- AddForeignKey
ALTER TABLE "empresas" ADD CONSTRAINT "empresas_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "paises"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rutas" ADD CONSTRAINT "rutas_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "paises"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ciudades" ADD CONSTRAINT "ciudades_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "paises"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "usuarios" ADD CONSTRAINT "usuarios_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "paises"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UsuarioDeudores" ADD CONSTRAINT "_UsuarioDeudores_A_fkey" FOREIGN KEY ("A") REFERENCES "deudores"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UsuarioDeudores" ADD CONSTRAINT "_UsuarioDeudores_B_fkey" FOREIGN KEY ("B") REFERENCES "usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UsuarioRutas" ADD CONSTRAINT "_UsuarioRutas_A_fkey" FOREIGN KEY ("A") REFERENCES "rutas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UsuarioRutas" ADD CONSTRAINT "_UsuarioRutas_B_fkey" FOREIGN KEY ("B") REFERENCES "usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;
