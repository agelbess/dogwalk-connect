require('dotenv').config()
const express = require('express')
const { MongoClient } = require('mongodb')
const jwt = require('jsonwebtoken')
const nodemailer = require('nodemailer')
const winston = require('winston')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Logger setup
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' })
  ]
})

// MongoDB connection
let db
const client = new MongoClient(process.env.MONGO_URI)

async function connectToDatabase() {
  try {
    await client.connect()
    db = client.db()
    logger.info('Connected to MongoDB')
  } catch (error) {
    logger.error('MongoDB connection error:', error)
    process.exit(1)
  }
}

// Nodemailer setup
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USERNAME,
    pass: process.env.SMTP_PASSWORD
  }
})

// Verify SMTP connection
transporter.verify((error, success) => {
  if (error) {
    logger.error('SMTP connection error:', error)
  } else {
    logger.info('SMTP server is ready to take our messages')
  }
})

// Routes

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// Request login link
app.post('/api/auth/request-login', async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({ error: 'Email is required' })
    }

    const users = db.collection('users')

    // Check if user exists, create if not
    let user = await users.findOne({ email })
    if (!user) {
      user = {
        email,
        createdAt: new Date(),
        lastLogin: null
      }
      await users.insertOne(user)
      logger.info(`New user created: ${email}`)
    }

    // Generate JWT token
    const token = jwt.sign(
      { email, userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    )

    // Create login link
    const loginLink = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/auth/callback?token=${token}`

    // Send email
    const mailOptions = {
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Your Magic Login Link',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Welcome!</h2>
          <p>Click the button below to log in to your account:</p>
          <a href="${loginLink}" 
             style="display: inline-block; background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">
            Login to Your Account
          </a>
          <p style="margin-top: 20px; color: #666;">
            This link will expire in 1 hour. If you didn't request this login, please ignore this email.
          </p>
        </div>
      `
    }

    await transporter.sendMail(mailOptions)
    logger.info(`Login email sent to: ${email}`)

    res.json({ message: 'Login link sent to your email' })
  } catch (error) {
    logger.error('Error in request-login:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Verify token and get user info
app.get('/api/auth/verify', async (req, res) => {
  try {
    const { token } = req.query

    if (!token) {
      return res.status(400).json({ error: 'Token is required' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const users = db.collection('users')
    const user = await users.findOne({ email: decoded.email })

    if (!user) {
      return res.status(401).json({ error: 'User not found' })
    }

    // Update last login
    await users.updateOne(
      { _id: user._id },
      { $set: { lastLogin: new Date() } }
    )

    res.json({
      user: {
        id: user._id,
        email: user.email,
        createdAt: user.createdAt,
        lastLogin: new Date()
      }
    })
  } catch (error) {
    logger.error('Error in verify:', error)
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' })
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' })
    }
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get logs endpoint for frontend
app.get('/api/logs', (req, res) => {
  try {
    const fs = require('fs')
    const path = require('path')
    
    const logPath = path.join(__dirname, 'logs', 'error.log')
    if (fs.existsSync(logPath)) {
      const logs = fs.readFileSync(logPath, 'utf8')
      const logLines = logs.split('\n').filter(line => line.trim())
      const recentLogs = logLines.slice(-50) // Last 50 log entries
      res.json({ logs: recentLogs })
    } else {
      res.json({ logs: [] })
    }
  } catch (error) {
    logger.error('Error reading logs:', error)
    res.status(500).json({ error: 'Error reading logs' })
  }
})

// Error handling middleware
app.use((error, req, res, next) => {
  logger.error('Unhandled error:', error)
  res.status(500).json({ error: 'Internal server error' })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Start server
async function startServer() {
  await connectToDatabase()
  
  app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`)
    logger.info(`Health check: http://localhost:${PORT}/health`)
  })
}

startServer().catch(error => {
  logger.error('Failed to start server:', error)
  process.exit(1)
})
