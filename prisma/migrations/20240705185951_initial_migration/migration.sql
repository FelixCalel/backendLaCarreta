/*
  Warnings:

  - The primary key for the `Company` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Company` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `DescriptionProduct` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `DescriptionProduct` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `address` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `address` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `contactId` column on the `address` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `storeId` column on the `address` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `allpricelist` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `allpricelist` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userId` column on the `allpricelist` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `category` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `category` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `contactinformation` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `contactinformation` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `descimg` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `descimg` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `descriptionsdocumentations` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `descriptionsdocumentations` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userId` column on the `descriptionsdocumentations` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToUpdate` column on the `descriptionsdocumentations` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToDelete` column on the `descriptionsdocumentations` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `deu` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `companyId` column on the `deu` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `id` column on the `deu` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `documentations` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `documentations` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userId` column on the `documentations` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToUpdate` column on the `documentations` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToDelete` column on the `documentations` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `documentcategories` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `documentcategories` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userId` column on the `documentcategories` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToUpdate` column on the `documentcategories` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToDelete` column on the `documentcategories` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `monthlysale` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `monthlysale` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `orderitems` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `quiantity` on the `orderitems` table. All the data in the column will be lost.
  - The `id` column on the `orderitems` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `companyId` column on the `orderitems` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `phaseId` column on the `orderitems` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToAccept` column on the `orderitems` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToCreate` column on the `orderitems` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToDelete` column on the `orderitems` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToUpdate` column on the `orderitems` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `orders` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `orders` table. All the data in the column will be lost.
  - The `idOrders` column on the `orders` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userId` column on the `orders` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `permissions` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `permissions` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `phonenumber` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `phonenumber` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `pricelistonproducts` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `assignedBy` column on the `pricelistonproducts` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `id` column on the `pricelistonproducts` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `products` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `products` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `categoryId` column on the `products` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userId` column on the `products` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `progress` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `progress` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `role` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `role` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `route` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `route` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `store` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `userIdToCraete` column on the `store` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToUpdate` column on the `store` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `userIdToDelete` column on the `store` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `id` column on the `store` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `topsale` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `topsale` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `town` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `town` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `typestate` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `typestate` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `users` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `Banco` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Empresa` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Pais` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `RawMaterialSample` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Roll` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SocioNegocio` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Usuario` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_UsuarioTocom_documento_clientes` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `com_documento_clientes` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tipo_moneda` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tipo_socios` table. If the table is not empty, all the data it contains will be lost.
  - Changed the type of `productId` on the `DescriptionProduct` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `A` on the `_CotegoriesToDocument` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `B` on the `_CotegoriesToDocument` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `A` on the `_DescToDocument` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `B` on the `_DescToDocument` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `A` on the `_OrdersToUsers` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `B` on the `_OrdersToUsers` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `A` on the `_PermissionsToRole` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `B` on the `_PermissionsToRole` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `A` on the `_RouteToStore` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `B` on the `_RouteToStore` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `townId` on the `address` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `userId` on the `category` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `userId` on the `contactinformation` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `userId` on the `descimg` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `descriptionProductId` on the `descimg` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `productId` on the `monthlysale` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `customerId` on the `monthlysale` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `quantity` to the `orderitems` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `orderId` on the `orderitems` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `productId` on the `orderitems` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `createUserId` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `userId` on the `permissions` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `contactId` on the `phonenumber` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `userId` on the `route` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `deuId` on the `store` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `customerId` on the `topsale` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `productId` on the `topsale` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `idState` on the `town` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `roleId` on the `users` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "Banco" DROP CONSTRAINT "Banco_paisId_fkey";

-- DropForeignKey
ALTER TABLE "DescriptionProduct" DROP CONSTRAINT "DescriptionProduct_productId_fkey";

-- DropForeignKey
ALTER TABLE "SocioNegocio" DROP CONSTRAINT "SocioNegocio_createdById_fkey";

-- DropForeignKey
ALTER TABLE "SocioNegocio" DROP CONSTRAINT "SocioNegocio_empresa_id_fkey";

-- DropForeignKey
ALTER TABLE "SocioNegocio" DROP CONSTRAINT "SocioNegocio_tipo_socios_id_fkey";

-- DropForeignKey
ALTER TABLE "SocioNegocio" DROP CONSTRAINT "SocioNegocio_updatedById_fkey";

-- DropForeignKey
ALTER TABLE "Usuario" DROP CONSTRAINT "Usuario_parentId_fkey";

-- DropForeignKey
ALTER TABLE "Usuario" DROP CONSTRAINT "Usuario_rollId_fkey";

-- DropForeignKey
ALTER TABLE "_CotegoriesToDocument" DROP CONSTRAINT "_CotegoriesToDocument_A_fkey";

-- DropForeignKey
ALTER TABLE "_CotegoriesToDocument" DROP CONSTRAINT "_CotegoriesToDocument_B_fkey";

-- DropForeignKey
ALTER TABLE "_DescToDocument" DROP CONSTRAINT "_DescToDocument_A_fkey";

-- DropForeignKey
ALTER TABLE "_DescToDocument" DROP CONSTRAINT "_DescToDocument_B_fkey";

-- DropForeignKey
ALTER TABLE "_OrdersToUsers" DROP CONSTRAINT "_OrdersToUsers_A_fkey";

-- DropForeignKey
ALTER TABLE "_OrdersToUsers" DROP CONSTRAINT "_OrdersToUsers_B_fkey";

-- DropForeignKey
ALTER TABLE "_PermissionsToRole" DROP CONSTRAINT "_PermissionsToRole_A_fkey";

-- DropForeignKey
ALTER TABLE "_PermissionsToRole" DROP CONSTRAINT "_PermissionsToRole_B_fkey";

-- DropForeignKey
ALTER TABLE "_RouteToStore" DROP CONSTRAINT "_RouteToStore_A_fkey";

-- DropForeignKey
ALTER TABLE "_RouteToStore" DROP CONSTRAINT "_RouteToStore_B_fkey";

-- DropForeignKey
ALTER TABLE "_UsuarioTocom_documento_clientes" DROP CONSTRAINT "_UsuarioTocom_documento_clientes_A_fkey";

-- DropForeignKey
ALTER TABLE "_UsuarioTocom_documento_clientes" DROP CONSTRAINT "_UsuarioTocom_documento_clientes_B_fkey";

-- DropForeignKey
ALTER TABLE "address" DROP CONSTRAINT "address_contactId_fkey";

-- DropForeignKey
ALTER TABLE "address" DROP CONSTRAINT "address_storeId_fkey";

-- DropForeignKey
ALTER TABLE "address" DROP CONSTRAINT "address_townId_fkey";

-- DropForeignKey
ALTER TABLE "allpricelist" DROP CONSTRAINT "allpricelist_userId_fkey";

-- DropForeignKey
ALTER TABLE "category" DROP CONSTRAINT "category_userId_fkey";

-- DropForeignKey
ALTER TABLE "com_documento_clientes" DROP CONSTRAINT "com_documento_clientes_socioNegocioId_fkey";

-- DropForeignKey
ALTER TABLE "contactinformation" DROP CONSTRAINT "contactinformation_userId_fkey";

-- DropForeignKey
ALTER TABLE "descimg" DROP CONSTRAINT "descimg_descriptionProductId_fkey";

-- DropForeignKey
ALTER TABLE "descimg" DROP CONSTRAINT "descimg_userId_fkey";

-- DropForeignKey
ALTER TABLE "descriptionsdocumentations" DROP CONSTRAINT "descriptionsdocumentations_userIdToDelete_fkey";

-- DropForeignKey
ALTER TABLE "descriptionsdocumentations" DROP CONSTRAINT "descriptionsdocumentations_userIdToUpdate_fkey";

-- DropForeignKey
ALTER TABLE "descriptionsdocumentations" DROP CONSTRAINT "descriptionsdocumentations_userId_fkey";

-- DropForeignKey
ALTER TABLE "deu" DROP CONSTRAINT "deu_companyId_fkey";

-- DropForeignKey
ALTER TABLE "documentations" DROP CONSTRAINT "documentations_userIdToDelete_fkey";

-- DropForeignKey
ALTER TABLE "documentations" DROP CONSTRAINT "documentations_userIdToUpdate_fkey";

-- DropForeignKey
ALTER TABLE "documentations" DROP CONSTRAINT "documentations_userId_fkey";

-- DropForeignKey
ALTER TABLE "documentcategories" DROP CONSTRAINT "documentcategories_userIdToDelete_fkey";

-- DropForeignKey
ALTER TABLE "documentcategories" DROP CONSTRAINT "documentcategories_userIdToUpdate_fkey";

-- DropForeignKey
ALTER TABLE "documentcategories" DROP CONSTRAINT "documentcategories_userId_fkey";

-- DropForeignKey
ALTER TABLE "monthlysale" DROP CONSTRAINT "monthlysale_customerId_fkey";

-- DropForeignKey
ALTER TABLE "monthlysale" DROP CONSTRAINT "monthlysale_productId_fkey";

-- DropForeignKey
ALTER TABLE "orderitems" DROP CONSTRAINT "orderitems_companyId_fkey";

-- DropForeignKey
ALTER TABLE "orderitems" DROP CONSTRAINT "orderitems_orderId_fkey";

-- DropForeignKey
ALTER TABLE "orderitems" DROP CONSTRAINT "orderitems_phaseId_fkey";

-- DropForeignKey
ALTER TABLE "orderitems" DROP CONSTRAINT "orderitems_productId_fkey";

-- DropForeignKey
ALTER TABLE "orderitems" DROP CONSTRAINT "orderitems_userIdToAccept_fkey";

-- DropForeignKey
ALTER TABLE "orderitems" DROP CONSTRAINT "orderitems_userIdToCreate_fkey";

-- DropForeignKey
ALTER TABLE "orderitems" DROP CONSTRAINT "orderitems_userIdToDelete_fkey";

-- DropForeignKey
ALTER TABLE "orderitems" DROP CONSTRAINT "orderitems_userIdToUpdate_fkey";

-- DropForeignKey
ALTER TABLE "permissions" DROP CONSTRAINT "permissions_userId_fkey";

-- DropForeignKey
ALTER TABLE "phonenumber" DROP CONSTRAINT "phonenumber_contactId_fkey";

-- DropForeignKey
ALTER TABLE "products" DROP CONSTRAINT "products_categoryId_fkey";

-- DropForeignKey
ALTER TABLE "products" DROP CONSTRAINT "products_userId_fkey";

-- DropForeignKey
ALTER TABLE "route" DROP CONSTRAINT "route_userId_fkey";

-- DropForeignKey
ALTER TABLE "store" DROP CONSTRAINT "store_deuId_fkey";

-- DropForeignKey
ALTER TABLE "store" DROP CONSTRAINT "store_userIdToCraete_fkey";

-- DropForeignKey
ALTER TABLE "store" DROP CONSTRAINT "store_userIdToDelete_fkey";

-- DropForeignKey
ALTER TABLE "store" DROP CONSTRAINT "store_userIdToUpdate_fkey";

-- DropForeignKey
ALTER TABLE "topsale" DROP CONSTRAINT "topsale_customerId_fkey";

-- DropForeignKey
ALTER TABLE "topsale" DROP CONSTRAINT "topsale_productId_fkey";

-- DropForeignKey
ALTER TABLE "town" DROP CONSTRAINT "town_idState_fkey";

-- DropForeignKey
ALTER TABLE "users" DROP CONSTRAINT "users_roleId_fkey";

-- DropIndex
DROP INDEX "Company_id_key";

-- DropIndex
DROP INDEX "DescriptionProduct_id_key";

-- DropIndex
DROP INDEX "allpricelist_id_key";

-- DropIndex
DROP INDEX "category_id_key";

-- DropIndex
DROP INDEX "contactinformation_id_key";

-- DropIndex
DROP INDEX "descimg_id_key";

-- DropIndex
DROP INDEX "deu_id_key";

-- DropIndex
DROP INDEX "monthlysale_id_key";

-- DropIndex
DROP INDEX "orderitems_id_key";

-- DropIndex
DROP INDEX "orders_idOrders_key";

-- DropIndex
DROP INDEX "orders_id_key";

-- DropIndex
DROP INDEX "phonenumber_id_key";

-- DropIndex
DROP INDEX "pricelistonproducts_id_key";

-- DropIndex
DROP INDEX "progress_id_key";

-- DropIndex
DROP INDEX "topsale_id_key";

-- AlterTable
ALTER TABLE "Company" DROP CONSTRAINT "Company_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Company_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "DescriptionProduct" DROP CONSTRAINT "DescriptionProduct_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "productId",
ADD COLUMN     "productId" INTEGER NOT NULL,
ADD CONSTRAINT "DescriptionProduct_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "_CotegoriesToDocument" DROP COLUMN "A",
ADD COLUMN     "A" INTEGER NOT NULL,
DROP COLUMN "B",
ADD COLUMN     "B" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "_DescToDocument" DROP COLUMN "A",
ADD COLUMN     "A" INTEGER NOT NULL,
DROP COLUMN "B",
ADD COLUMN     "B" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "_OrdersToUsers" DROP COLUMN "A",
ADD COLUMN     "A" INTEGER NOT NULL,
DROP COLUMN "B",
ADD COLUMN     "B" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "_PermissionsToRole" DROP COLUMN "A",
ADD COLUMN     "A" INTEGER NOT NULL,
DROP COLUMN "B",
ADD COLUMN     "B" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "_RouteToStore" DROP COLUMN "A",
ADD COLUMN     "A" INTEGER NOT NULL,
DROP COLUMN "B",
ADD COLUMN     "B" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "address" DROP CONSTRAINT "address_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "contactId",
ADD COLUMN     "contactId" INTEGER,
DROP COLUMN "storeId",
ADD COLUMN     "storeId" INTEGER,
DROP COLUMN "townId",
ADD COLUMN     "townId" INTEGER NOT NULL,
ADD CONSTRAINT "address_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "allpricelist" DROP CONSTRAINT "allpricelist_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER,
ADD CONSTRAINT "allpricelist_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "category" DROP CONSTRAINT "category_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER NOT NULL,
ADD CONSTRAINT "category_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "contactinformation" DROP CONSTRAINT "contactinformation_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER NOT NULL,
ADD CONSTRAINT "contactinformation_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "descimg" DROP CONSTRAINT "descimg_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER NOT NULL,
DROP COLUMN "descriptionProductId",
ADD COLUMN     "descriptionProductId" INTEGER NOT NULL,
ADD CONSTRAINT "descimg_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "descriptionsdocumentations" DROP CONSTRAINT "descriptionsdocumentations_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER,
DROP COLUMN "userIdToUpdate",
ADD COLUMN     "userIdToUpdate" INTEGER,
DROP COLUMN "userIdToDelete",
ADD COLUMN     "userIdToDelete" INTEGER,
ADD CONSTRAINT "descriptionsdocumentations_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "deu" DROP CONSTRAINT "deu_pkey",
DROP COLUMN "companyId",
ADD COLUMN     "companyId" INTEGER,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "deu_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "documentations" DROP CONSTRAINT "documentations_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER,
DROP COLUMN "userIdToUpdate",
ADD COLUMN     "userIdToUpdate" INTEGER,
DROP COLUMN "userIdToDelete",
ADD COLUMN     "userIdToDelete" INTEGER,
ADD CONSTRAINT "documentations_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "documentcategories" DROP CONSTRAINT "documentcategories_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER,
DROP COLUMN "userIdToUpdate",
ADD COLUMN     "userIdToUpdate" INTEGER,
DROP COLUMN "userIdToDelete",
ADD COLUMN     "userIdToDelete" INTEGER,
ADD CONSTRAINT "documentcategories_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "monthlysale" DROP CONSTRAINT "monthlysale_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "productId",
ADD COLUMN     "productId" INTEGER NOT NULL,
DROP COLUMN "customerId",
ADD COLUMN     "customerId" INTEGER NOT NULL,
ADD CONSTRAINT "monthlysale_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "orderitems" DROP CONSTRAINT "orderitems_pkey",
DROP COLUMN "quiantity",
ADD COLUMN     "quantity" INTEGER NOT NULL,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "orderId",
ADD COLUMN     "orderId" INTEGER NOT NULL,
DROP COLUMN "productId",
ADD COLUMN     "productId" INTEGER NOT NULL,
DROP COLUMN "companyId",
ADD COLUMN     "companyId" INTEGER,
DROP COLUMN "phaseId",
ADD COLUMN     "phaseId" INTEGER,
DROP COLUMN "userIdToAccept",
ADD COLUMN     "userIdToAccept" INTEGER,
DROP COLUMN "userIdToCreate",
ADD COLUMN     "userIdToCreate" INTEGER,
DROP COLUMN "userIdToDelete",
ADD COLUMN     "userIdToDelete" INTEGER,
DROP COLUMN "userIdToUpdate",
ADD COLUMN     "userIdToUpdate" INTEGER,
ADD CONSTRAINT "orderitems_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "orders" DROP CONSTRAINT "orders_pkey",
DROP COLUMN "id",
DROP COLUMN "idOrders",
ADD COLUMN     "idOrders" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER,
DROP COLUMN "createUserId",
ADD COLUMN     "createUserId" INTEGER NOT NULL,
ADD CONSTRAINT "orders_pkey" PRIMARY KEY ("idOrders");

-- AlterTable
ALTER TABLE "permissions" DROP CONSTRAINT "permissions_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER NOT NULL,
ADD CONSTRAINT "permissions_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "phonenumber" DROP CONSTRAINT "phonenumber_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "contactId",
ADD COLUMN     "contactId" INTEGER NOT NULL,
ADD CONSTRAINT "phonenumber_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "pricelistonproducts" DROP CONSTRAINT "pricelistonproducts_pkey",
DROP COLUMN "assignedBy",
ADD COLUMN     "assignedBy" INTEGER,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "pricelistonproducts_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "products" DROP CONSTRAINT "products_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "categoryId",
ADD COLUMN     "categoryId" INTEGER,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER,
ADD CONSTRAINT "products_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "progress" DROP CONSTRAINT "progress_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "progress_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "role" DROP CONSTRAINT "role_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "role_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "route" DROP CONSTRAINT "route_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" INTEGER NOT NULL,
ADD CONSTRAINT "route_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "store" DROP CONSTRAINT "store_pkey",
DROP COLUMN "userIdToCraete",
ADD COLUMN     "userIdToCraete" INTEGER,
DROP COLUMN "userIdToUpdate",
ADD COLUMN     "userIdToUpdate" INTEGER,
DROP COLUMN "userIdToDelete",
ADD COLUMN     "userIdToDelete" INTEGER,
DROP COLUMN "deuId",
ADD COLUMN     "deuId" INTEGER NOT NULL,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "store_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "topsale" DROP CONSTRAINT "topsale_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "customerId",
ADD COLUMN     "customerId" INTEGER NOT NULL,
DROP COLUMN "productId",
ADD COLUMN     "productId" INTEGER NOT NULL,
ADD CONSTRAINT "topsale_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "town" DROP CONSTRAINT "town_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "idState",
ADD COLUMN     "idState" INTEGER NOT NULL,
ADD CONSTRAINT "town_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "typestate" DROP CONSTRAINT "typestate_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "typestate_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "roleId",
ADD COLUMN     "roleId" INTEGER NOT NULL,
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

-- DropTable
DROP TABLE "Banco";

-- DropTable
DROP TABLE "Empresa";

-- DropTable
DROP TABLE "Pais";

-- DropTable
DROP TABLE "RawMaterialSample";

-- DropTable
DROP TABLE "Roll";

-- DropTable
DROP TABLE "SocioNegocio";

-- DropTable
DROP TABLE "Usuario";

-- DropTable
DROP TABLE "_UsuarioTocom_documento_clientes";

-- DropTable
DROP TABLE "com_documento_clientes";

-- DropTable
DROP TABLE "tipo_moneda";

-- DropTable
DROP TABLE "tipo_socios";

-- CreateIndex
CREATE INDEX "DescriptionProduct_productId_idx" ON "DescriptionProduct"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "_CotegoriesToDocument_AB_unique" ON "_CotegoriesToDocument"("A", "B");

-- CreateIndex
CREATE INDEX "_CotegoriesToDocument_B_index" ON "_CotegoriesToDocument"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_DescToDocument_AB_unique" ON "_DescToDocument"("A", "B");

-- CreateIndex
CREATE INDEX "_DescToDocument_B_index" ON "_DescToDocument"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_OrdersToUsers_AB_unique" ON "_OrdersToUsers"("A", "B");

-- CreateIndex
CREATE INDEX "_OrdersToUsers_B_index" ON "_OrdersToUsers"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_PermissionsToRole_AB_unique" ON "_PermissionsToRole"("A", "B");

-- CreateIndex
CREATE INDEX "_PermissionsToRole_B_index" ON "_PermissionsToRole"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_RouteToStore_AB_unique" ON "_RouteToStore"("A", "B");

-- CreateIndex
CREATE INDEX "_RouteToStore_B_index" ON "_RouteToStore"("B");

-- CreateIndex
CREATE INDEX "address_id_createAt_idx" ON "address"("id", "createAt");

-- CreateIndex
CREATE UNIQUE INDEX "address_id_contactId_storeId_townId_key" ON "address"("id", "contactId", "storeId", "townId");

-- CreateIndex
CREATE INDEX "allpricelist_idList_id_idx" ON "allpricelist"("idList", "id");

-- CreateIndex
CREATE UNIQUE INDEX "category_id_name_userId_key" ON "category"("id", "name", "userId");

-- CreateIndex
CREATE INDEX "contactinformation_userId_idx" ON "contactinformation"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "contactinformation_id_userId_key" ON "contactinformation"("id", "userId");

-- CreateIndex
CREATE INDEX "descimg_descriptionProductId_userId_idx" ON "descimg"("descriptionProductId", "userId");

-- CreateIndex
CREATE INDEX "descriptionsdocumentations_id_subTitle_idx" ON "descriptionsdocumentations"("id", "subTitle");

-- CreateIndex
CREATE INDEX "deu_correlativo_id_idx" ON "deu"("correlativo", "id");

-- CreateIndex
CREATE UNIQUE INDEX "deu_id_mainPriceList_key" ON "deu"("id", "mainPriceList");

-- CreateIndex
CREATE INDEX "documentations_title_userId_idx" ON "documentations"("title", "userId");

-- CreateIndex
CREATE INDEX "monthlysale_customerId_productId_idx" ON "monthlysale"("customerId", "productId");

-- CreateIndex
CREATE INDEX "orderitems_orderId_productId_idx" ON "orderitems"("orderId", "productId");

-- CreateIndex
CREATE INDEX "orders_userId_idx" ON "orders"("userId");

-- CreateIndex
CREATE INDEX "phonenumber_contactId_idx" ON "phonenumber"("contactId");

-- CreateIndex
CREATE INDEX "products_categoryId_id_idx" ON "products"("categoryId", "id");

-- CreateIndex
CREATE UNIQUE INDEX "products_id_categoryId_userId_name_key" ON "products"("id", "categoryId", "userId", "name");

-- CreateIndex
CREATE INDEX "progress_id_idx" ON "progress"("id");

-- CreateIndex
CREATE INDEX "route_id_name_idx" ON "route"("id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "route_id_userId_key" ON "route"("id", "userId");

-- CreateIndex
CREATE INDEX "store_id_name_idx" ON "store"("id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "store_id_userIdToCraete_deuId_key" ON "store"("id", "userIdToCraete", "deuId");

-- CreateIndex
CREATE INDEX "topsale_customerId_productId_idx" ON "topsale"("customerId", "productId");

-- CreateIndex
CREATE INDEX "town_id_name_idx" ON "town"("id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "town_id_idState_name_key" ON "town"("id", "idState", "name");

-- CreateIndex
CREATE UNIQUE INDEX "typestate_id_name_key" ON "typestate"("id", "name");

-- CreateIndex
CREATE INDEX "users_roleId_cxId_idx" ON "users"("roleId", "cxId");

-- CreateIndex
CREATE UNIQUE INDEX "users_id_cxId_userName_email_key" ON "users"("id", "cxId", "userName", "email");

-- AddForeignKey
ALTER TABLE "deu" ADD CONSTRAINT "deu_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "store" ADD CONSTRAINT "store_deuId_fkey" FOREIGN KEY ("deuId") REFERENCES "deu"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "store" ADD CONSTRAINT "store_userIdToCraete_fkey" FOREIGN KEY ("userIdToCraete") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "store" ADD CONSTRAINT "store_userIdToDelete_fkey" FOREIGN KEY ("userIdToDelete") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "store" ADD CONSTRAINT "store_userIdToUpdate_fkey" FOREIGN KEY ("userIdToUpdate") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "monthlysale" ADD CONSTRAINT "monthlysale_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "monthlysale" ADD CONSTRAINT "monthlysale_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "topsale" ADD CONSTRAINT "topsale_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "topsale" ADD CONSTRAINT "topsale_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "route" ADD CONSTRAINT "route_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documentcategories" ADD CONSTRAINT "documentcategories_userIdToDelete_fkey" FOREIGN KEY ("userIdToDelete") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documentcategories" ADD CONSTRAINT "documentcategories_userIdToUpdate_fkey" FOREIGN KEY ("userIdToUpdate") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documentcategories" ADD CONSTRAINT "documentcategories_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documentations" ADD CONSTRAINT "documentations_userIdToDelete_fkey" FOREIGN KEY ("userIdToDelete") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documentations" ADD CONSTRAINT "documentations_userIdToUpdate_fkey" FOREIGN KEY ("userIdToUpdate") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documentations" ADD CONSTRAINT "documentations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "descriptionsdocumentations" ADD CONSTRAINT "descriptionsdocumentations_userIdToDelete_fkey" FOREIGN KEY ("userIdToDelete") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "descriptionsdocumentations" ADD CONSTRAINT "descriptionsdocumentations_userIdToUpdate_fkey" FOREIGN KEY ("userIdToUpdate") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "descriptionsdocumentations" ADD CONSTRAINT "descriptionsdocumentations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contactinformation" ADD CONSTRAINT "contactinformation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "phonenumber" ADD CONSTRAINT "phonenumber_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES "contactinformation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "address" ADD CONSTRAINT "address_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES "contactinformation"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "address" ADD CONSTRAINT "address_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "store"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "address" ADD CONSTRAINT "address_townId_fkey" FOREIGN KEY ("townId") REFERENCES "town"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "town" ADD CONSTRAINT "town_idState_fkey" FOREIGN KEY ("idState") REFERENCES "typestate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderitems" ADD CONSTRAINT "orderitems_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderitems" ADD CONSTRAINT "orderitems_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("idOrders") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderitems" ADD CONSTRAINT "orderitems_phaseId_fkey" FOREIGN KEY ("phaseId") REFERENCES "progress"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderitems" ADD CONSTRAINT "orderitems_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderitems" ADD CONSTRAINT "orderitems_userIdToAccept_fkey" FOREIGN KEY ("userIdToAccept") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderitems" ADD CONSTRAINT "orderitems_userIdToCreate_fkey" FOREIGN KEY ("userIdToCreate") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderitems" ADD CONSTRAINT "orderitems_userIdToDelete_fkey" FOREIGN KEY ("userIdToDelete") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orderitems" ADD CONSTRAINT "orderitems_userIdToUpdate_fkey" FOREIGN KEY ("userIdToUpdate") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "allpricelist" ADD CONSTRAINT "allpricelist_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "category"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DescriptionProduct" ADD CONSTRAINT "DescriptionProduct_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "descimg" ADD CONSTRAINT "descimg_descriptionProductId_fkey" FOREIGN KEY ("descriptionProductId") REFERENCES "DescriptionProduct"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "descimg" ADD CONSTRAINT "descimg_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "category" ADD CONSTRAINT "category_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "permissions" ADD CONSTRAINT "permissions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RouteToStore" ADD CONSTRAINT "_RouteToStore_A_fkey" FOREIGN KEY ("A") REFERENCES "route"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RouteToStore" ADD CONSTRAINT "_RouteToStore_B_fkey" FOREIGN KEY ("B") REFERENCES "store"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CotegoriesToDocument" ADD CONSTRAINT "_CotegoriesToDocument_A_fkey" FOREIGN KEY ("A") REFERENCES "documentations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CotegoriesToDocument" ADD CONSTRAINT "_CotegoriesToDocument_B_fkey" FOREIGN KEY ("B") REFERENCES "documentcategories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DescToDocument" ADD CONSTRAINT "_DescToDocument_A_fkey" FOREIGN KEY ("A") REFERENCES "descriptionsdocumentations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DescToDocument" ADD CONSTRAINT "_DescToDocument_B_fkey" FOREIGN KEY ("B") REFERENCES "documentations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrdersToUsers" ADD CONSTRAINT "_OrdersToUsers_A_fkey" FOREIGN KEY ("A") REFERENCES "orders"("idOrders") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrdersToUsers" ADD CONSTRAINT "_OrdersToUsers_B_fkey" FOREIGN KEY ("B") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PermissionsToRole" ADD CONSTRAINT "_PermissionsToRole_A_fkey" FOREIGN KEY ("A") REFERENCES "permissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PermissionsToRole" ADD CONSTRAINT "_PermissionsToRole_B_fkey" FOREIGN KEY ("B") REFERENCES "role"("id") ON DELETE CASCADE ON UPDATE CASCADE;
