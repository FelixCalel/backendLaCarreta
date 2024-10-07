/*
  Warnings:

  - Made the column `roleId` on table `usuarios` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "usuarios" ALTER COLUMN "roleId" SET NOT NULL;
