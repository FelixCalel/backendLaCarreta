/*
  Warnings:

  - You are about to drop the column `roleId` on the `Usuario` table. All the data in the column will be lost.
  - The primary key for the `deu` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the `Role` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[id]` on the table `deu` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `rollId` to the `Usuario` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "roles" AS ENUM ('USER', 'ADMIN', 'SELLER', 'BUYLLER', 'INVENTARY', 'PRODUCTION', 'QUALITY', 'DISPLAY', 'CLIENTS');

-- DropForeignKey
ALTER TABLE "Usuario" DROP CONSTRAINT "Usuario_roleId_fkey";

-- DropIndex
DROP INDEX "pricelistonproducts_productId_idx";

-- AlterTable
ALTER TABLE "Usuario" DROP COLUMN "roleId",
ADD COLUMN     "rollId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "deu" DROP CONSTRAINT "deu_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "deu_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "deu_id_seq";

-- DropTable
DROP TABLE "Role";

-- CreateTable
CREATE TABLE "monthlysale" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "month" TEXT NOT NULL,
    "dateTime" TIMESTAMP(3) NOT NULL,
    "revenue" DECIMAL(10,2) NOT NULL,
    "revenueRank" INTEGER NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "monthlysale_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "topsale" (
    "id" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "month" TIMESTAMP(3) NOT NULL,
    "revenue" DECIMAL(65,30) NOT NULL,
    "revenueRank" INTEGER NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "topsale_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "route" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "route_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "documentcategories" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "userIdToUpdate" TEXT,
    "userIdToDelete" TEXT,
    "name" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "documentcategories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "documentations" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "userIdToUpdate" TEXT,
    "userIdToDelete" TEXT,
    "title" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "documentations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "descriptionsdocumentations" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "userIdToUpdate" TEXT,
    "userIdToDelete" TEXT,
    "subTitle" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "img" TEXT,
    "img2" TEXT,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "descriptionsdocumentations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contactinformation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "contactinformation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "phonenumber" (
    "id" TEXT NOT NULL,
    "contactId" TEXT NOT NULL,
    "phoneNumber" INTEGER NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "phonenumber_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "address" (
    "id" TEXT NOT NULL,
    "contactId" TEXT,
    "storeId" TEXT,
    "townId" TEXT NOT NULL,
    "addressLine1" TEXT NOT NULL,
    "addressLine2" TEXT,
    "addressLine3" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "zipCode" INTEGER,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "address_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "typestate" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "typestate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "town" (
    "id" TEXT NOT NULL,
    "idState" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "town_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orders" (
    "idOrders" TEXT NOT NULL,
    "id" SERIAL NOT NULL,
    "userId" TEXT,
    "createUserId" TEXT NOT NULL,
    "orderDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "totalAmout" DECIMAL(10,2) NOT NULL,
    "status" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("idOrders")
);

-- CreateTable
CREATE TABLE "orderitems" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "quiantity" INTEGER NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "companyId" TEXT,
    "phaseId" TEXT,
    "userIdToAccept" TEXT,
    "userIdToCreate" TEXT,
    "userIdToDelete" TEXT,
    "userIdToUpdate" TEXT,
    "deleteAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "orderitems_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "progress" (
    "id" TEXT NOT NULL,
    "phase" TEXT NOT NULL,
    "doc" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "progress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "allpricelist" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "idList" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "desc" TEXT,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "allpricelist_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "products" (
    "id" TEXT NOT NULL,
    "categoryId" TEXT,
    "userId" TEXT,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "whsCode" TEXT NOT NULL,
    "imgMainProduct" TEXT,
    "onHand" INTEGER NOT NULL,
    "frozenFor" BOOLEAN NOT NULL,
    "invntItem" BOOLEAN NOT NULL,
    "isActive" BOOLEAN NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DescriptionProduct" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "desc" TEXT NOT NULL,
    "desc1" TEXT,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DescriptionProduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "descimg" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "descriptionProductId" TEXT NOT NULL,
    "imgs" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "descimg_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "category" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RawMaterialSample" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "permissions" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "role" (
    "id" TEXT NOT NULL,
    "nameRoles" "roles" NOT NULL DEFAULT 'USER',
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "cxId" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "userName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "img" TEXT,
    "google" BOOLEAN NOT NULL DEFAULT false,
    "microsoft" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isValidated" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Roll" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "estodo" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Roll_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_RouteToStore" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_CotegoriesToDocument" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_DescToDocument" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_OrdersToUsers" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_PermissionsToRole" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "monthlysale_id_key" ON "monthlysale"("id");

-- CreateIndex
CREATE INDEX "monthlysale_customerId_productId_idx" ON "monthlysale"("customerId", "productId");

-- CreateIndex
CREATE UNIQUE INDEX "topsale_id_key" ON "topsale"("id");

-- CreateIndex
CREATE INDEX "topsale_customerId_productId_idx" ON "topsale"("customerId", "productId");

-- CreateIndex
CREATE INDEX "route_id_name_idx" ON "route"("id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "route_id_userId_key" ON "route"("id", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "documentcategories_name_key" ON "documentcategories"("name");

-- CreateIndex
CREATE INDEX "documentcategories_name_idx" ON "documentcategories"("name");

-- CreateIndex
CREATE UNIQUE INDEX "documentations_title_key" ON "documentations"("title");

-- CreateIndex
CREATE INDEX "documentations_title_userId_idx" ON "documentations"("title", "userId");

-- CreateIndex
CREATE INDEX "descriptionsdocumentations_id_subTitle_idx" ON "descriptionsdocumentations"("id", "subTitle");

-- CreateIndex
CREATE UNIQUE INDEX "contactinformation_id_key" ON "contactinformation"("id");

-- CreateIndex
CREATE INDEX "contactinformation_userId_idx" ON "contactinformation"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "contactinformation_id_userId_key" ON "contactinformation"("id", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "phonenumber_id_key" ON "phonenumber"("id");

-- CreateIndex
CREATE UNIQUE INDEX "phonenumber_phoneNumber_key" ON "phonenumber"("phoneNumber");

-- CreateIndex
CREATE INDEX "phonenumber_contactId_idx" ON "phonenumber"("contactId");

-- CreateIndex
CREATE INDEX "address_id_createAt_idx" ON "address"("id", "createAt");

-- CreateIndex
CREATE UNIQUE INDEX "address_id_contactId_storeId_townId_key" ON "address"("id", "contactId", "storeId", "townId");

-- CreateIndex
CREATE UNIQUE INDEX "typestate_id_name_key" ON "typestate"("id", "name");

-- CreateIndex
CREATE INDEX "town_id_name_idx" ON "town"("id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "town_id_idState_name_key" ON "town"("id", "idState", "name");

-- CreateIndex
CREATE UNIQUE INDEX "orders_idOrders_key" ON "orders"("idOrders");

-- CreateIndex
CREATE UNIQUE INDEX "orders_id_key" ON "orders"("id");

-- CreateIndex
CREATE INDEX "orders_userId_idx" ON "orders"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "orderitems_id_key" ON "orderitems"("id");

-- CreateIndex
CREATE INDEX "orderitems_orderId_productId_idx" ON "orderitems"("orderId", "productId");

-- CreateIndex
CREATE UNIQUE INDEX "progress_id_key" ON "progress"("id");

-- CreateIndex
CREATE INDEX "progress_id_idx" ON "progress"("id");

-- CreateIndex
CREATE UNIQUE INDEX "allpricelist_id_key" ON "allpricelist"("id");

-- CreateIndex
CREATE UNIQUE INDEX "allpricelist_idList_key" ON "allpricelist"("idList");

-- CreateIndex
CREATE INDEX "allpricelist_idList_id_idx" ON "allpricelist"("idList", "id");

-- CreateIndex
CREATE UNIQUE INDEX "products_code_key" ON "products"("code");

-- CreateIndex
CREATE INDEX "products_categoryId_id_idx" ON "products"("categoryId", "id");

-- CreateIndex
CREATE UNIQUE INDEX "products_id_categoryId_userId_name_key" ON "products"("id", "categoryId", "userId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "DescriptionProduct_id_key" ON "DescriptionProduct"("id");

-- CreateIndex
CREATE INDEX "DescriptionProduct_productId_idx" ON "DescriptionProduct"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "descimg_id_key" ON "descimg"("id");

-- CreateIndex
CREATE INDEX "descimg_descriptionProductId_userId_idx" ON "descimg"("descriptionProductId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "category_id_key" ON "category"("id");

-- CreateIndex
CREATE UNIQUE INDEX "category_id_name_userId_key" ON "category"("id", "name", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "RawMaterialSample_id_key" ON "RawMaterialSample"("id");

-- CreateIndex
CREATE UNIQUE INDEX "permissions_name_key" ON "permissions"("name");

-- CreateIndex
CREATE INDEX "permissions_name_idx" ON "permissions"("name");

-- CreateIndex
CREATE INDEX "role_nameRoles_idx" ON "role"("nameRoles");

-- CreateIndex
CREATE INDEX "users_roleId_cxId_idx" ON "users"("roleId", "cxId");

-- CreateIndex
CREATE UNIQUE INDEX "users_id_cxId_userName_email_key" ON "users"("id", "cxId", "userName", "email");

-- CreateIndex
CREATE UNIQUE INDEX "Roll_nombre_key" ON "Roll"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "_RouteToStore_AB_unique" ON "_RouteToStore"("A", "B");

-- CreateIndex
CREATE INDEX "_RouteToStore_B_index" ON "_RouteToStore"("B");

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
CREATE UNIQUE INDEX "deu_id_key" ON "deu"("id");

-- CreateIndex
CREATE INDEX "pricelistonproducts_priceListId_productId_idx" ON "pricelistonproducts"("priceListId", "productId");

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
ALTER TABLE "pricelistonproducts" ADD CONSTRAINT "pricelistonproducts_priceListId_fkey" FOREIGN KEY ("priceListId") REFERENCES "allpricelist"("idList") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pricelistonproducts" ADD CONSTRAINT "pricelistonproducts_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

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
ALTER TABLE "Usuario" ADD CONSTRAINT "Usuario_rollId_fkey" FOREIGN KEY ("rollId") REFERENCES "Roll"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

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
