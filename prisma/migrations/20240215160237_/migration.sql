/*
  Warnings:

  - You are about to drop the column `conf_omunidad_id` on the `SocioNegocio` table. All the data in the column will be lost.
  - Added the required column `password` to the `Usuario` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "SocioNegocio" DROP COLUMN "conf_omunidad_id",
ADD COLUMN     "conf_comunidad_id" INTEGER;

-- AlterTable
ALTER TABLE "Usuario" ADD COLUMN     "password" VARCHAR(50) NOT NULL;
