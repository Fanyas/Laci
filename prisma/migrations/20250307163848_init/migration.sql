/*
  Warnings:

  - Added the required column `expiryDate` to the `Subscription` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ExpiredDate" AS ENUM ('month', 'year');

-- AlterTable
ALTER TABLE "Comment" ADD COLUMN     "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "subscriptionId" INTEGER;

-- AlterTable
ALTER TABLE "Subscription" ADD COLUMN     "expiryDate" "ExpiredDate" NOT NULL;

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "Subscription"("id") ON DELETE SET NULL ON UPDATE CASCADE;
