/*
  Warnings:

  - The primary key for the `pricelistonproducts` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `pricelistonproducts` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `store` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[id,mainPriceList]` on the table `deu` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "pricelistonproducts_id_key";

-- DropIndex
DROP INDEX "store_id_key";

-- AlterTable
ALTER TABLE "deu" ADD COLUMN     "mainPriceList" TEXT,
ALTER COLUMN "phoneNumber" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "pricelistonproducts" DROP CONSTRAINT "pricelistonproducts_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "pricelistonproducts_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "store" DROP CONSTRAINT "store_pkey",
ALTER COLUMN "deuId" SET DATA TYPE TEXT,
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "store_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "store_id_seq";

-- CreateIndex
CREATE UNIQUE INDEX "deu_id_mainPriceList_key" ON "deu"("id", "mainPriceList");

-- AddForeignKey
ALTER TABLE "deu" ADD CONSTRAINT "deu_mainPriceList_fkey" FOREIGN KEY ("mainPriceList") REFERENCES "pricelistonproducts"("priceListId") ON DELETE SET NULL ON UPDATE CASCADE;
