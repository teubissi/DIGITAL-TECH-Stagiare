import { Router } from 'express'
import { AuthController } from '../controllers/auth.controller'
import { validateDto } from '../middleware/validate.middleware'
import { authenticate } from '../middleware/auth.middleware'
import {
  RegisterDto,
  LoginDto,
  ForgotPasswordDto,
  VerifyOtpDto,
  ResetPasswordDto,
} from '../DTO/auth.dto'

const router = Router()
const controller = new AuthController()

router.post('/register', validateDto(RegisterDto), (req, res) => controller.register(req, res))
router.post('/login', validateDto(LoginDto), (req, res) => controller.login(req, res))
router.post('/forgot-password', validateDto(ForgotPasswordDto), (req, res) => controller.forgotPassword(req, res))
router.post('/verify-otp', validateDto(VerifyOtpDto), (req, res) => controller.verifyOtp(req, res))
router.post('/reset-password', validateDto(ResetPasswordDto), (req, res) => controller.resetPassword(req, res))


export default router