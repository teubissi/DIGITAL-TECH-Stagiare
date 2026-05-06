import 'reflect-metadata'
import {
  IsEmail,
  IsEnum,
  IsString,
  MinLength,
  MaxLength,
  IsNotEmpty,
  Matches
} from 'class-validator'
import { Transform } from 'class-transformer'
import { Role } from '@prisma/client'

export class RegisterDto {
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  @IsString({ message: 'Le nom doit être une chaîne de caractères' })
  @MaxLength(50, { message: 'Le nom ne peut pas dépasser 50 caractères' })
  nom_utilisateur!: string

  @IsNotEmpty({ message: 'Le prénom est obligatoire' })
  @IsString({ message: 'Le prénom doit être une chaîne de caractères' })
  @MaxLength(50, { message: 'Le prénom ne peut pas dépasser 50 caractères' })
  prenom_utilisateur!: string

  @IsNotEmpty({ message: "L'email est obligatoire" })
  @IsEmail({}, { message: "L'email n'est pas valide" })
  email_utilisateur!: string

  @IsNotEmpty({ message: 'Le mot de passe est obligatoire' })
  @MinLength(6, { message: 'Le mot de passe doit contenir au moins 6 caractères' })
  @MaxLength(50, { message: 'Le mot de passe ne peut pas dépasser 50 caractères' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: 'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre'
  })
  password_utilisateur!: string

  @IsNotEmpty({ message: 'Le rôle est obligatoire' })
  @IsEnum(Role, { message: `Le rôle doit être : ${Object.values(Role).join(', ')}` })
  role!: Role
}

export class LoginDto {
  @IsNotEmpty({ message: "L'email est obligatoire" })
  @IsEmail({}, { message: "L'email n'est pas valide" })
  email_utilisateur!: string

  @IsNotEmpty({ message: 'Le mot de passe est obligatoire' })
  @IsString({ message: 'Le mot de passe doit être une chaîne de caractères' })
  password_utilisateur!: string
}

export class ForgotPasswordDto {
  @IsNotEmpty({ message: "L'email est obligatoire" })
  @IsEmail({}, { message: "L'email n'est pas valide" })
  email_utilisateur!: string
}

export class VerifyOtpDto {
  @IsNotEmpty({ message: "L'email est obligatoire" })
  @IsEmail({}, { message: "L'email n'est pas valide" })
  email_reset!: string

  @IsNotEmpty({ message: 'Le code OTP est obligatoire' })
  @IsString({ message: 'Le code OTP doit être une chaîne de caractères' })
  @MinLength(6, { message: 'Le code OTP doit contenir 6 chiffres' })
  @MaxLength(6, { message: 'Le code OTP doit contenir 6 chiffres' })
  code_otp!: string
}

export class ResetPasswordDto {
  @IsNotEmpty({ message: 'Le token de réinitialisation est obligatoire' })
  @IsString({ message: 'Le token doit être une chaîne de caractères' })
  resetToken!: string

  @IsNotEmpty({ message: 'Le nouveau mot de passe est obligatoire' })
  @MinLength(6, { message: 'Le mot de passe doit contenir au moins 6 caractères' })
  @MaxLength(50, { message: 'Le mot de passe ne peut pas dépasser 50 caractères' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: 'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre'
  })
  nouveauMotDePasse!: string
}

export class ChangePasswordDto {
  @IsNotEmpty({ message: 'L\'ancien mot de passe est obligatoire' })
  @IsString({ message: 'L\'ancien mot de passe doit être une chaîne de caractères' })
  ancienMotDePasse!: string

  @IsNotEmpty({ message: 'Le nouveau mot de passe est obligatoire' })
  @MinLength(6, { message: 'Le mot de passe doit contenir au moins 6 caractères' })
  @MaxLength(50, { message: 'Le mot de passe ne peut pas dépasser 50 caractères' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: 'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre'
  })
  nouveauMotDePasse!: string
}