/*
  Warnings:

  - The primary key for the `deu` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `deu` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `store` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `store` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[id]` on the table `store` will be added. If there are existing duplicate values, this will fail.
  - Changed the type of `nit` on the `deu` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `phoneNumber` on the `deu` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `deuId` on the `store` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "store" DROP CONSTRAINT "store_deuId_fkey";

-- AlterTable
ALTER TABLE "deu" DROP CONSTRAINT "deu_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "nit",
ADD COLUMN     "nit" INTEGER NOT NULL,
DROP COLUMN "phoneNumber",
ADD COLUMN     "phoneNumber" INTEGER NOT NULL,
ADD CONSTRAINT "deu_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "store" DROP CONSTRAINT "store_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "deuId",
ADD COLUMN     "deuId" INTEGER NOT NULL,
ADD CONSTRAINT "store_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE UNIQUE INDEX "deu_id_key" ON "deu"("id");

-- CreateIndex
CREATE INDEX "deu_correlativo_id_idx" ON "deu"("correlativo", "id");

-- CreateIndex
CREATE UNIQUE INDEX "store_id_key" ON "store"("id");

-- CreateIndex
CREATE INDEX "store_id_name_idx" ON "store"("id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "store_id_userIdToCraete_deuId_key" ON "store"("id", "userIdToCraete", "deuId");

-- AddForeignKey
ALTER TABLE "store" ADD CONSTRAINT "store_deuId_fkey" FOREIGN KEY ("deuId") REFERENCES "deu"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
