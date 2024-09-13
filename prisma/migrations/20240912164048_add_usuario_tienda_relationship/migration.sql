-- AddForeignKey
ALTER TABLE "tiendas" ADD CONSTRAINT "tiendas_deudorId_fkey" FOREIGN KEY ("deudorId") REFERENCES "deudores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tiendas" ADD CONSTRAINT "tiendas_usuarioCreadoPorId_fkey" FOREIGN KEY ("usuarioCreadoPorId") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tiendas" ADD CONSTRAINT "tiendas_usuarioActualizadoPorId_fkey" FOREIGN KEY ("usuarioActualizadoPorId") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tiendas" ADD CONSTRAINT "tiendas_usuarioEliminadoPorId_fkey" FOREIGN KEY ("usuarioEliminadoPorId") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;
