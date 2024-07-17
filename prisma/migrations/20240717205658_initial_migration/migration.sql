-- DropForeignKey
ALTER TABLE "Company" DROP CONSTRAINT "Company_paisId_fkey";

-- AlterTable
ALTER TABLE "Company" ALTER COLUMN "paisId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "Pais"("id") ON DELETE SET NULL ON UPDATE CASCADE;
