/*
  Warnings:

  - You are about to drop the `roles` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE "usuarios" ADD COLUMN     "roleId" INTEGER;

-- DropTable
DROP TABLE "roles";
