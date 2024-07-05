/*
  Warnings:

  - You are about to drop the column `mainPriceList` on the `deu` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "deu" DROP CONSTRAINT "deu_mainPriceList_fkey";

-- DropIndex
DROP INDEX "deu_id_mainPriceList_key";

-- DropIndex
DROP INDEX "pricelistonproducts_priceListId_productId_idx";

-- AlterTable
ALTER TABLE "deu" DROP COLUMN "mainPriceList";

-- CreateIndex
CREATE INDEX "pricelistonproducts_productId_idx" ON "pricelistonproducts"("productId");
