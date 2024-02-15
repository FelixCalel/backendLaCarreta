/*
  Warnings:

  - Added the required column `correo_validado` to the `Usuario` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Usuario" ADD COLUMN     "correo_validado" BOOLEAN NOT NULL;
