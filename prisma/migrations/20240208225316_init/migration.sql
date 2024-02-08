-- CreateTable
CREATE TABLE "SocioNegocio" (
    "id" SERIAL NOT NULL,
    "nit" VARCHAR(12) NOT NULL,
    "nombre_alias" VARCHAR(50) NOT NULL,
    "razon_social" VARCHAR(50) NOT NULL,
    "correo_electronico" VARCHAR(60) NOT NULL,
    "direccion_fisica" TEXT NOT NULL,
    "telefono" VARCHAR(15) NOT NULL,
    "telefono_empresa" VARCHAR(15) NOT NULL,
    "direccion_entrega" TEXT NOT NULL,
    "correlativo" VARCHAR(12) NOT NULL,
    "conf_pais_id" INTEGER,
    "conf_depatamento_id" INTEGER,
    "conf_municipio_id" INTEGER,
    "conf_omunidad_id" INTEGER,
    "com_vendedor_id" INTEGER,
    "com_plazo_credito_id" INTEGER,
    "com_lista_precio_id" INTEGER,
    "com_puesto_id" INTEGER,
    "empresa_id" INTEGER,
    "estado" BOOLEAN,
    "tipo_cliente_id" INTEGER,
    "geopocision" VARCHAR(100),
    "vendedor_cod_sap" INTEGER,

    CONSTRAINT "SocioNegocio_pkey" PRIMARY KEY ("id")
);
