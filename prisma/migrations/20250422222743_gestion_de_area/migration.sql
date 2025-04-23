/*
  Warnings:

  - You are about to drop the `categorias` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "categorias";

-- CreateTable
CREATE TABLE "prod_area" (
    "id" SERIAL NOT NULL,
    "encargado_id" INTEGER NOT NULL,
    "opcion_id" INTEGER NOT NULL,
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,
    "create_by" INTEGER NOT NULL,
    "update_by" INTEGER,
    "state" BOOLEAN NOT NULL,

    CONSTRAINT "prod_area_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prod_mesa" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,
    "create_by" INTEGER NOT NULL,
    "update_by" INTEGER,
    "state" BOOLEAN NOT NULL,

    CONSTRAINT "prod_mesa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prod_grupo" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,
    "create_by" INTEGER NOT NULL,
    "update_by" INTEGER,
    "state" BOOLEAN NOT NULL,

    CONSTRAINT "prod_grupo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prod_categoria" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,
    "create_by" INTEGER NOT NULL,
    "update_by" INTEGER,
    "state" BOOLEAN NOT NULL,

    CONSTRAINT "prod_categoria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prod_asignacion_area" (
    "id" SERIAL NOT NULL,
    "id_area" INTEGER NOT NULL,
    "id_categoria" INTEGER NOT NULL,
    "id_grupo" INTEGER NOT NULL,
    "comentario" TEXT,
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,
    "create_by" INTEGER NOT NULL,
    "update_by" INTEGER,
    "state" BOOLEAN NOT NULL,

    CONSTRAINT "prod_asignacion_area_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prod_asignacion_area_mesa" (
    "id" SERIAL NOT NULL,
    "id_area" INTEGER NOT NULL,
    "id_mesa" INTEGER NOT NULL,
    "comentario" TEXT,
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,
    "create_by" INTEGER NOT NULL,
    "update_by" INTEGER,
    "state" BOOLEAN NOT NULL,

    CONSTRAINT "prod_asignacion_area_mesa_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "prod_area" ADD CONSTRAINT "prod_area_encargado_id_fkey" FOREIGN KEY ("encargado_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prod_area" ADD CONSTRAINT "prod_area_opcion_id_fkey" FOREIGN KEY ("opcion_id") REFERENCES "opcion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prod_asignacion_area" ADD CONSTRAINT "prod_asignacion_area_id_area_fkey" FOREIGN KEY ("id_area") REFERENCES "prod_area"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prod_asignacion_area" ADD CONSTRAINT "prod_asignacion_area_id_categoria_fkey" FOREIGN KEY ("id_categoria") REFERENCES "prod_categoria"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prod_asignacion_area" ADD CONSTRAINT "prod_asignacion_area_id_grupo_fkey" FOREIGN KEY ("id_grupo") REFERENCES "prod_grupo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prod_asignacion_area_mesa" ADD CONSTRAINT "prod_asignacion_area_mesa_id_area_fkey" FOREIGN KEY ("id_area") REFERENCES "prod_area"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prod_asignacion_area_mesa" ADD CONSTRAINT "prod_asignacion_area_mesa_id_mesa_fkey" FOREIGN KEY ("id_mesa") REFERENCES "prod_mesa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
