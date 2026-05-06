/*
  Warnings:

  - You are about to drop the column `password_utlisateur` on the `Utilisateur` table. All the data in the column will be lost.
  - Added the required column `password_utilisateur` to the `Utilisateur` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Utilisateur" DROP COLUMN "password_utlisateur",
ADD COLUMN     "password_utilisateur" TEXT NOT NULL;
