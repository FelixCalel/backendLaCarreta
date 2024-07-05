/*
  Warnings:

  - A unique constraint covering the columns `[id,userIdToCraete,deuId]` on the table `store` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "store_id_userIdToCraete_deuId_key" ON "store"("id", "userIdToCraete", "deuId");
