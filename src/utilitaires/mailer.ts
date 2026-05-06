import nodemailer from 'nodemailer'

export const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export const sendOtpEmail = async (email: string, otp: string) => {
  await transporter.sendMail({
    from: `"DIGITAL TECH STAGIAIRES" <${process.env.EMAIL_USER}>`,
    to: email,
    subject:'RENITIALISATION DU MOT DE PASSE',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 400px; margin: auto;">
        <h2>Réinitialisation de mot de passe</h2>
        <p>Voici ton code OTP. Il expire dans <strong>10 minutes</strong>.</p>
        <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; 
                    text-align: center; padding: 20px; background: #f0f0f0; 
                    border-radius: 8px;">
          ${otp}
        </div>
        <p style="color: #999; font-size: 12px;">
          Si tu n'as pas demandé cette réinitialisation, ignore cet email.
        </p>
      </div>
    `,
  })
}