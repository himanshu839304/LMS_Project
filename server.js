// server.js
const express = require('express')
const nodemailer = require('nodemailer')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

app.post('/send', async (req, res) => {
  const { email, message } = req.body

  // Configure your Gmail SMTP
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'yourgmail@gmail.com',      // your Gmail
      pass: 'your-app-password'         // your Gmail App Password (not your Gmail password)
    }
  })

  try {
    await transporter.sendMail({
      from: 'yourgmail@gmail.com',
      to: email,
      subject: 'Message from MSK Institute',
      text: message
    })
    res.json({ success: true })
  } catch (err) {
    res.json({ success: false, error: err.message })
  }
})

app.listen(5000, () => console.log('Server running on port 5000'))