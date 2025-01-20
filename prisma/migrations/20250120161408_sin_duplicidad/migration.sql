/*
  Warnings:

  - A unique constraint covering the columns `[pedidoId,productoId]` on the table `detalles_orden` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "detalles_orden_pedidoId_productoId_key" ON "detalles_orden"("pedidoId", "productoId");
