/*
  Warnings:

  - Changed the type of `descuento` on the `tiendas` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "tiendas" DROP COLUMN "descuento",
ADD COLUMN     "descuento" DECIMAL(65,30) NOT NULL;
