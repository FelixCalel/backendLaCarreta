/*
  Warnings:

  - The primary key for the `deu` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `deu` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- DropIndex
DROP INDEX "deu_id_key";

-- AlterTable
ALTER TABLE "deu" DROP CONSTRAINT "deu_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "deu_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE INDEX "deu_correlativo_id_idx" ON "deu"("correlativo", "id");

-- CreateIndex
CREATE UNIQUE INDEX "deu_id_mainPriceList_key" ON "deu"("id", "mainPriceList");
