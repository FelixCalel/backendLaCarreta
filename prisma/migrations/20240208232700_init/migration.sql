-- AlterTable
ALTER TABLE "SocioNegocio" ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "created_by" INTEGER,
ADD COLUMN     "sync" BOOLEAN,
ADD COLUMN     "update_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "update_by" INTEGER;

-- CreateTable
CREATE TABLE "com_documento_clientes" (
    "id" SERIAL NOT NULL,
    "socioNegocioId" INTEGER NOT NULL,
    "path" VARCHAR(150) NOT NULL,
    "nombre" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" INTEGER,
    "update_by" INTEGER,

    CONSTRAINT "com_documento_clientes_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "com_documento_clientes" ADD CONSTRAINT "com_documento_clientes_socioNegocioId_fkey" FOREIGN KEY ("socioNegocioId") REFERENCES "SocioNegocio"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
