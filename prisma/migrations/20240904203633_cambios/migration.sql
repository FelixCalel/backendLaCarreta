/*
  Warnings:

  - You are about to alter the column `descuento` on the `tiendas` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(10,2)`.

*/
-- AlterTable
ALTER TABLE "tiendas" ALTER COLUMN "descuento" SET DATA TYPE DECIMAL(10,2);
