-- CreateTable
CREATE TABLE "deu" (
    "id" TEXT NOT NULL,
    "correlativo" TEXT NOT NULL,
    "nit" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "deliveryAddress" TEXT NOT NULL,
    "creditTerm" INTEGER NOT NULL,
    "mainPriceList" TEXT,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "companyId" TEXT,

    CONSTRAINT "deu_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "deu_id_key" ON "deu"("id");

-- CreateIndex
CREATE INDEX "deu_correlativo_id_idx" ON "deu"("correlativo", "id");
