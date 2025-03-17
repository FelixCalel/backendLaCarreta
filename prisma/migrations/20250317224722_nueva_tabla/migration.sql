-- CreateTable
CREATE TABLE "ExportacionCompra" (
    "id" SERIAL NOT NULL,
    "compraId" INTEGER NOT NULL,
    "roleId" INTEGER NOT NULL,
    "fechaExportacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "exportado" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "ExportacionCompra_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ExportacionCompra" ADD CONSTRAINT "ExportacionCompra_compraId_fkey" FOREIGN KEY ("compraId") REFERENCES "Compras"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExportacionCompra" ADD CONSTRAINT "ExportacionCompra_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "Role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
