-- DropForeignKey
ALTER TABLE "Usuario" DROP CONSTRAINT "Usuario_rollId_fkey";

-- AlterTable
ALTER TABLE "Usuario" ALTER COLUMN "estado" DROP DEFAULT,
ALTER COLUMN "rollId" DROP NOT NULL,
ALTER COLUMN "correo_validado" DROP DEFAULT;

-- AddForeignKey
ALTER TABLE "Usuario" ADD CONSTRAINT "Usuario_rollId_fkey" FOREIGN KEY ("rollId") REFERENCES "Roll"("id") ON DELETE SET NULL ON UPDATE CASCADE;
