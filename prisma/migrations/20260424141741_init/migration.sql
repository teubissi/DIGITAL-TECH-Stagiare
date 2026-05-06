-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'RH', 'ENCADREUR', 'STAGIAIRE');

-- CreateEnum
CREATE TYPE "StatutStage" AS ENUM ('EN_COURS', 'TERMINE', 'ABANDONNE');

-- CreateEnum
CREATE TYPE "StatutCandidature" AS ENUM ('RECU', 'EN_ETUDE', 'ENTRETIEN', 'ACCEPTE', 'REFUSE');

-- CreateEnum
CREATE TYPE "StatutObjectif" AS ENUM ('A_FAIRE', 'EN_COURS', 'TERMINE');

-- CreateTable
CREATE TABLE "Utilisateur" (
    "id_utilisateur" SERIAL NOT NULL,
    "nom_utilisateur" TEXT NOT NULL,
    "prenom_utilisateur" TEXT NOT NULL,
    "email_utilisateur" TEXT NOT NULL,
    "password_utlisateur" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Utilisateur_pkey" PRIMARY KEY ("id_utilisateur")
);

-- CreateTable
CREATE TABLE "Departement" (
    "id_departement" SERIAL NOT NULL,
    "nom_departement" TEXT NOT NULL,

    CONSTRAINT "Departement_pkey" PRIMARY KEY ("id_departement")
);

-- CreateTable
CREATE TABLE "Stagiaire" (
    "id_stagiaire" SERIAL NOT NULL,
    "utilisateurId" INTEGER NOT NULL,
    "departementId" INTEGER NOT NULL,
    "ecole" TEXT NOT NULL,
    "dateDebut" TIMESTAMP(3) NOT NULL,
    "dateFin" TIMESTAMP(3) NOT NULL,
    "statut" "StatutStage" NOT NULL DEFAULT 'EN_COURS',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Stagiaire_pkey" PRIMARY KEY ("id_stagiaire")
);

-- CreateTable
CREATE TABLE "Presence" (
    "id_presence" SERIAL NOT NULL,
    "stagiaireId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "heureEntree" TIMESTAMP(3) NOT NULL,
    "heureSortie" TIMESTAMP(3),
    "absent" BOOLEAN NOT NULL DEFAULT false,
    "motifAbsence" TEXT,

    CONSTRAINT "Presence_pkey" PRIMARY KEY ("id_presence")
);

-- CreateTable
CREATE TABLE "Offre" (
    "id_offre" SERIAL NOT NULL,
    "titre_offre" TEXT NOT NULL,
    "description_offre" TEXT NOT NULL,
    "createdById" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Offre_pkey" PRIMARY KEY ("id_offre")
);

-- CreateTable
CREATE TABLE "Candidature" (
    "id_candidature" SERIAL NOT NULL,
    "offreId" INTEGER NOT NULL,
    "nom_candidat" TEXT NOT NULL,
    "prenom_candidat" TEXT NOT NULL,
    "email_candidat" TEXT NOT NULL,
    "cv_candidat" TEXT,
    "lettre_candidat" TEXT,
    "statut" "StatutCandidature" NOT NULL DEFAULT 'RECU',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Candidature_pkey" PRIMARY KEY ("id_candidature")
);

-- CreateTable
CREATE TABLE "Roadmap" (
    "id_roadmap" SERIAL NOT NULL,
    "stagiaireId" INTEGER NOT NULL,
    "createdById" INTEGER NOT NULL,
    "titre" TEXT NOT NULL,
    "description" TEXT,
    "dateDebut" TIMESTAMP(3) NOT NULL,
    "dateFin" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Roadmap_pkey" PRIMARY KEY ("id_roadmap")
);

-- CreateTable
CREATE TABLE "Objectif" (
    "id_objectif" SERIAL NOT NULL,
    "roadmapId" INTEGER NOT NULL,
    "titre" TEXT NOT NULL,
    "description" TEXT,
    "statut" "StatutObjectif" NOT NULL DEFAULT 'A_FAIRE',
    "ordre" INTEGER NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Objectif_pkey" PRIMARY KEY ("id_objectif")
);

-- CreateIndex
CREATE UNIQUE INDEX "Utilisateur_email_utilisateur_key" ON "Utilisateur"("email_utilisateur");

-- CreateIndex
CREATE UNIQUE INDEX "Stagiaire_utilisateurId_key" ON "Stagiaire"("utilisateurId");

-- AddForeignKey
ALTER TABLE "Stagiaire" ADD CONSTRAINT "Stagiaire_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id_utilisateur") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Stagiaire" ADD CONSTRAINT "Stagiaire_departementId_fkey" FOREIGN KEY ("departementId") REFERENCES "Departement"("id_departement") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Presence" ADD CONSTRAINT "Presence_stagiaireId_fkey" FOREIGN KEY ("stagiaireId") REFERENCES "Stagiaire"("id_stagiaire") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Offre" ADD CONSTRAINT "Offre_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "Utilisateur"("id_utilisateur") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Candidature" ADD CONSTRAINT "Candidature_offreId_fkey" FOREIGN KEY ("offreId") REFERENCES "Offre"("id_offre") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Roadmap" ADD CONSTRAINT "Roadmap_stagiaireId_fkey" FOREIGN KEY ("stagiaireId") REFERENCES "Stagiaire"("id_stagiaire") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Roadmap" ADD CONSTRAINT "Roadmap_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "Utilisateur"("id_utilisateur") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Objectif" ADD CONSTRAINT "Objectif_roadmapId_fkey" FOREIGN KEY ("roadmapId") REFERENCES "Roadmap"("id_roadmap") ON DELETE RESTRICT ON UPDATE CASCADE;
