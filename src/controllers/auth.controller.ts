import { Request, Response } from 'express'
import { AuthService } from '../services/auth.service'
import { AuthRequest } from '../middleware/auth.middleware'

const service = new AuthService()

export class AuthController {

  async register(req: Request, res: Response) {
    try {
      const result = await service.register(req.body)
      res.status(201).json({ message: 'Compte créé avec succès', utilisateur: result })
    } catch (e: any) {
      res.status(e.status || 500).json({ message: e.message || 'Erreur serveur' })
    }
  }

  async login(req: Request, res: Response) {
    try {
      const result = await service.login(req.body)
      res.json({ message: 'Connexion réussie', ...result })
    } catch (e: any) {
      res.status(e.status || 500).json({ message: e.message || 'Erreur serveur' })
    }
  }

  async forgotPassword(req: Request, res: Response) {
    try {
      const result = await service.forgotPassword(req.body)
      res.json(result)
    } catch (e: any) {
      res.status(e.status || 500).json({ message: e.message || 'Erreur serveur' })
    }
  }

  async verifyOtp(req: Request, res: Response) {
    try {
      const result = await service.verifyOtp(req.body)
      res.json(result)
    } catch (e: any) {
      res.status(e.status || 500).json({ message: e.message || 'Erreur serveur' })
    }
  }

  async resetPassword(req: Request, res: Response) {
    try {
      const result = await service.resetPassword(req.body)
      res.json(result)
    } catch (e: any) {
      res.status(e.status || 500).json({ message: e.message || 'Erreur serveur' })
    }
  }

  
}