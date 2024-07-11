/*
  Warnings:

  - A unique constraint covering the columns `[id,mainPriceList]` on the table `deu` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "deu_correlativo_companyId_key";

-- CreateIndex
CREATE UNIQUE INDEX "deu_id_mainPriceList_key" ON "deu"("id", "mainPriceList");
