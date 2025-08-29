/*
  Warnings:

  - A unique constraint covering the columns `[authorId,level]` on the table `Subscription` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Subscription_authorId_level_key" ON "Subscription"("authorId", "level");
