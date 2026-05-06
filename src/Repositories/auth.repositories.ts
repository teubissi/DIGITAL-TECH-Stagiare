import { prisma } from '../prisma'
import { Role } from '@prisma/client'

export class AuthRepository {

  async findUserByEmail(email_utilisateur: string) {
    return prisma.utilisateur.findUnique({ 
      where: { 
        email_utilisateur: email_utilisateur 
      } 
    })
  }

  async findUserById(id_utilisateur: number) {
    return prisma.utilisateur.findUnique({
      where: {
        id_utilisateur: id_utilisateur
      }
    })
  }

  async createUser(data: {
    nom_utilisateur: string
    prenom_utilisateur: string
    email_utilisateur: string
    password_utilisateur: string
    role: Role
  }) {
    return prisma.utilisateur.create({ data })
  }

  async updatePassword(email_utilisateur: string, password_utilisateur: string) {
    return prisma.utilisateur.update({
      where: { email_utilisateur },
      data: { password_utilisateur } 
    })
  }

  async updatePasswordById(id_utilisateur: number, password_utilisateur: string) {
    return prisma.utilisateur.update({
      where: { id_utilisateur },
      data: { password_utilisateur }
    })
  }

  async createOtp(email_reset: string, code_otp: string, expiresAt: Date) {
    return prisma.otpCode.create({
      data: { email_reset, code_otp, expiresAt }
    })
  }

  async findValidOtp(email_reset: string, code_otp: string) {
    return prisma.otpCode.findFirst({
      where: {
        email_reset,
        code_otp,
        used: false,
        expiresAt: { gt: new Date() }
      }
    })
  }

  async markOtpUsed(id_otp: number) {
    return prisma.otpCode.update({
      where: { id_otp },
      data: { used: true }
    })
  }
}