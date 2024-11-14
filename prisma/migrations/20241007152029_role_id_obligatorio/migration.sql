/*
  Warnings:

  - You are about to drop the `_RoleToUsuario` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_RoleToUsuario" DROP CONSTRAINT "_RoleToUsuario_A_fkey";

-- DropForeignKey
ALTER TABLE "_RoleToUsuario" DROP CONSTRAINT "_RoleToUsuario_B_fkey";

-- DropTable
DROP TABLE "_RoleToUsuario";

-- AddForeignKey
ALTER TABLE "usuarios" ADD CONSTRAINT "usuarios_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "Role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
