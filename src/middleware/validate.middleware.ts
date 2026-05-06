import 'reflect-metadata'
import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { Request, Response, NextFunction } from 'express'

export const validateDto = (DtoClass: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log('Body reçu:', req.body)
      
      const instance = plainToInstance(DtoClass, req.body, {
        enableImplicitConversion: true
      })
      
      console.log('Instance créée:', instance)
      
      const errors = await validate(instance, {
        skipMissingProperties: false
      })

      console.log('Erreurs de validation:', errors)

      if (errors.length > 0) {
        const messages = errors.map(e => Object.values(e.constraints || {}).join(', '))
        res.status(400).json({ message: 'Données invalides', errors: messages })
        return
      }

      req.body = instance
      next()
    } catch (error) {
      console.error('Erreur de validation:', error)
      res.status(500).json({ message: 'Erreur lors de la validation', error: (error as Error).message })
    }
  }
}