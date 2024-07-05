-- DropForeignKey
ALTER TABLE "store" DROP CONSTRAINT "store_deuId_fkey";

-- AlterTable
ALTER TABLE "deu" ALTER COLUMN "nit" SET DATA TYPE TEXT;
