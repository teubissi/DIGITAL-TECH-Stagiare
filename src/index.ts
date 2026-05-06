import 'reflect-metadata'
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRouter from './routes/auth.routes'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth', authRouter)

app.get('/api/test', (req, res) => {
  res.json({ message: 'Serveur opérationnel !' })
})

app.listen(5000, () => {
  console.log('Serveur démarré sur le port 5000')
})