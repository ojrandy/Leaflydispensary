-- CreateEnum
CREATE TYPE "StrainType" AS ENUM ('INDICA', 'SATIVA', 'HYBRID', 'NONE');

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "brand" TEXT,
ADD COLUMN     "effects" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "flavours" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "imageFiles" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "salePrice" INTEGER,
ADD COLUMN     "sku" TEXT,
ADD COLUMN     "strainType" "StrainType" NOT NULL DEFAULT 'NONE',
ADD COLUMN     "unit" TEXT;

-- AlterTable
ALTER TABLE "ProductImage" ADD COLUMN     "sourceName" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Product_sku_key" ON "Product"("sku");

