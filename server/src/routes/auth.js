import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { body } from 'express-validator'
import pool from '../db.js'
import { asyncHandler } from '../utils.js'
import { requireAuth, signToken, validate } from '../middleware/auth.js'

const router = Router()

function publicUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
  }
}

router.post(
  '/signup',
  body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Name is required.'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required.'),
  body('password')
    .isLength({ min: 6, max: 72 })
    .withMessage('Password must be at least 6 characters.'),
  validate,
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body
    const [existing] = await pool.query(
      'SELECT id FROM users WHERE email = :email LIMIT 1',
      { email },
    )
    if (existing.length) {
      return res.status(409).json({ error: 'An account with this email already exists.' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const [result] = await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES (:name, :email, :passwordHash, 'customer')`,
      { name, email, passwordHash },
    )

    const user = {
      id: result.insertId,
      name,
      email,
      role: 'customer',
    }
    const token = signToken(user)
    return res.status(201).json({ token, user })
  }),
)

router.post(
  '/login',
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required.'),
  body('password').notEmpty().withMessage('Password is required.'),
  validate,
  asyncHandler(async (req, res) => {
    const { email, password } = req.body
    const [rows] = await pool.query(
      'SELECT id, name, email, password_hash, role, created_at FROM users WHERE email = :email LIMIT 1',
      { email },
    )
    const row = rows[0]
    if (!row) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const ok = await bcrypt.compare(password, row.password_hash)
    if (!ok) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const user = publicUser(row)
    const token = signToken(user)
    return res.json({ token, user })
  }),
)

router.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    const [rows] = await pool.query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = :id LIMIT 1',
      { id: req.user.id },
    )
    if (!rows[0]) {
      return res.status(404).json({ error: 'User not found.' })
    }
    return res.json({ user: publicUser(rows[0]) })
  }),
)

export default router
