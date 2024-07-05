/*
  Warnings:

  - A unique constraint covering the columns `[id,mainPriceList]` on the table `deu` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateTable
CREATE TABLE "Company" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "alias" TEXT NOT NULL,
    "nit" TEXT NOT NULL,
    "db" TEXT NOT NULL,
    "ipdb" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pricelistonproducts" (
    "id" TEXT NOT NULL,
    "priceListId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "assignedBy" TEXT,
    "price" DOUBLE PRECISION NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "pricelistonproducts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "store" (
    "id" TEXT NOT NULL,
    "deuId" TEXT NOT NULL,
    "userIdToCraete" TEXT,
    "userIdToUpdate" TEXT,
    "userIdToDelete" TEXT,
    "name" TEXT NOT NULL,
    "desc" TEXT,
    "img" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "store_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Company_id_key" ON "Company"("id");

-- CreateIndex
CREATE UNIQUE INDEX "pricelistonproducts_id_key" ON "pricelistonproducts"("id");

-- CreateIndex
CREATE UNIQUE INDEX "pricelistonproducts_priceListId_key" ON "pricelistonproducts"("priceListId");

-- CreateIndex
CREATE UNIQUE INDEX "pricelistonproducts_productId_key" ON "pricelistonproducts"("productId");

-- CreateIndex
CREATE INDEX "pricelistonproducts_priceListId_productId_idx" ON "pricelistonproducts"("priceListId", "productId");

-- CreateIndex
CREATE INDEX "store_id_name_idx" ON "store"("id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "deu_id_mainPriceList_key" ON "deu"("id", "mainPriceList");

-- AddForeignKey
ALTER TABLE "deu" ADD CONSTRAINT "deu_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "deu" ADD CONSTRAINT "deu_mainPriceList_fkey" FOREIGN KEY ("mainPriceList") REFERENCES "pricelistonproducts"("priceListId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "store" ADD CONSTRAINT "store_deuId_fkey" FOREIGN KEY ("deuId") REFERENCES "deu"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
