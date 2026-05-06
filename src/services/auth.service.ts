import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { AuthRepository } from '../Repositories/auth.repositories'
import { sendOtpEmail } from '../utilitaires/mailer'
import {
  RegisterDto,
  LoginDto,
  ForgotPasswordDto,
  VerifyOtpDto,
  ResetPasswordDto,
} from '../DTO/auth.dto'

const repo = new AuthRepository()

export class AuthService {

  async register(dto: RegisterDto) {
    const existant = await repo.findUserByEmail(dto.email_utilisateur)
    if (existant) throw { status: 400, message: 'Cet email est déjà utilisé' }

    const hash = await bcrypt.hash(dto.password_utilisateur, 10)
    const utilisateur = await repo.createUser({ ...dto,password_utilisateur: hash })

    return {
      id: utilisateur.id_utilisateur,
      nom: utilisateur.nom_utilisateur,
      prenom: utilisateur.prenom_utilisateur,
      email: utilisateur.email_utilisateur,
      role: utilisateur.role
    }
  }

  async login(dto: LoginDto) {
    const utilisateur = await repo.findUserByEmail(dto.email_utilisateur)
    if (!utilisateur) throw { status: 404, message: 'Utilisateur introuvable' }

    const valide = await bcrypt.compare(dto.password_utilisateur, utilisateur.password_utilisateur)
    if (!valide) throw { status: 401, message: 'Mot de passe incorrect' }

    const token = jwt.sign(
      { id: utilisateur.id_utilisateur, role: utilisateur.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    )

    return {
      token,
      utilisateur: {
        id: utilisateur.id_utilisateur,
        nom: utilisateur.nom_utilisateur,
        prenom: utilisateur.prenom_utilisateur,
        email: utilisateur.email_utilisateur,
        role: utilisateur.role
      }
    }
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const utilisateur = await repo.findUserByEmail(dto.email_utilisateur)
    if (!utilisateur) throw { status: 404, message: 'Aucun compte associé à cet email' }

    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

    await repo.createOtp(dto.email_utilisateur, otp, expiresAt)
    await sendOtpEmail(dto.email_utilisateur, otp)

    return { message: 'Code OTP envoyé par email' }
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const otp = await repo.findValidOtp(dto.email_reset, dto.code_otp)
    if (!otp) throw { status: 400, message: 'Code OTP invalide ou expiré' }

    await repo.markOtpUsed(otp.id_otp)

    const resetToken = jwt.sign(
      { email: dto.email_reset },
      process.env.JWT_SECRET as string,
      { expiresIn: '15m' }
    )

    return { message: 'Code vérifié', resetToken }
  }

  async resetPassword(dto: ResetPasswordDto) {
    try {
      const payload = jwt.verify(
        dto.resetToken,
        process.env.JWT_SECRET as string
      ) as { email: string }

      const hash = await bcrypt.hash(dto.nouveauMotDePasse, 10)
      await repo.updatePassword(payload.email, hash)

      return { message: 'Mot de passe réinitialisé avec succès' }
    } catch {
      throw { status: 401, message: 'Token invalide ou expiré' }
    }
  }

  
}