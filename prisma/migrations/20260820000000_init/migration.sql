-- CreateEnum
CREATE TYPE "EstadoEncuesta" AS ENUM ('borrador', 'enviada');

-- CreateEnum
CREATE TYPE "TipoOverride" AS ENUM ('agregado', 'eliminado');

-- CreateEnum
CREATE TYPE "ColumnaClasificacion" AS ENUM ('sin_clasificar', 'esta_bien', 'le_sobran', 'le_falta');

-- CreateTable
CREATE TABLE "Participante" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Participante_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Encuesta" (
    "id" TEXT NOT NULL,
    "participanteId" TEXT NOT NULL,
    "estado" "EstadoEncuesta" NOT NULL DEFAULT 'borrador',
    "borrador" JSONB,
    "frenteFallaId" TEXT,
    "frenteFallaDetalle" TEXT,
    "porcentajeFuera" INTEGER,
    "categoriasFuera" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "otroTexto" TEXT,
    "creadaEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadaEl" TIMESTAMP(3) NOT NULL,
    "enviadaEl" TIMESTAMP(3),

    CONSTRAINT "Encuesta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RespuestaFrente" (
    "id" TEXT NOT NULL,
    "encuestaId" TEXT NOT NULL,
    "frenteId" TEXT NOT NULL,
    "puntos" INTEGER NOT NULL DEFAULT 0,
    "peso" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "nivel" TEXT,
    "frecuencia" TEXT,
    "entregable" TEXT,
    "campoAbierto" TEXT,

    CONSTRAINT "RespuestaFrente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReconocimientoFrente" (
    "id" TEXT NOT NULL,
    "encuestaId" TEXT NOT NULL,
    "frenteId" TEXT NOT NULL,
    "nombreReferente" TEXT,

    CONSTRAINT "ReconocimientoFrente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Override" (
    "id" TEXT NOT NULL,
    "frenteId" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo" "TipoOverride" NOT NULL,
    "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Override_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Clasificacion" (
    "id" TEXT NOT NULL,
    "frenteId" TEXT NOT NULL,
    "columna" "ColumnaClasificacion" NOT NULL DEFAULT 'sin_clasificar',
    "nota" TEXT,
    "actualizadaEl" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Clasificacion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Config" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "encuestaCerrada" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Config_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Participante_nombre_key" ON "Participante"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "Encuesta_participanteId_key" ON "Encuesta"("participanteId");

-- CreateIndex
CREATE UNIQUE INDEX "RespuestaFrente_encuestaId_frenteId_key" ON "RespuestaFrente"("encuestaId", "frenteId");

-- CreateIndex
CREATE UNIQUE INDEX "ReconocimientoFrente_encuestaId_frenteId_key" ON "ReconocimientoFrente"("encuestaId", "frenteId");

-- CreateIndex
CREATE UNIQUE INDEX "Override_frenteId_nombre_key" ON "Override"("frenteId", "nombre");

-- CreateIndex
CREATE UNIQUE INDEX "Clasificacion_frenteId_key" ON "Clasificacion"("frenteId");

-- AddForeignKey
ALTER TABLE "Encuesta" ADD CONSTRAINT "Encuesta_participanteId_fkey" FOREIGN KEY ("participanteId") REFERENCES "Participante"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RespuestaFrente" ADD CONSTRAINT "RespuestaFrente_encuestaId_fkey" FOREIGN KEY ("encuestaId") REFERENCES "Encuesta"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReconocimientoFrente" ADD CONSTRAINT "ReconocimientoFrente_encuestaId_fkey" FOREIGN KEY ("encuestaId") REFERENCES "Encuesta"("id") ON DELETE CASCADE ON UPDATE CASCADE;
