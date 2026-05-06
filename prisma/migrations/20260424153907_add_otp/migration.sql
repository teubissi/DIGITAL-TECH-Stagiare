-- CreateTable
CREATE TABLE "OtpCode" (
    "id_otp" SERIAL NOT NULL,
    "email_reset" TEXT NOT NULL,
    "code_otp" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "used" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OtpCode_pkey" PRIMARY KEY ("id_otp")
);
