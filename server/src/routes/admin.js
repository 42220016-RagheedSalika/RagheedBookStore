import { Router } from 'express'
import pool from '../db.js'
import { asyncHandler } from '../utils.js'
import { requireAuth, requireAdmin } from '../middleware/auth.js'

const router = Router()

router.get(
  '/users',
  requireAuth,
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const [rows] = await pool.query(
      `SELECT id, name, email, role, created_at
       FROM users
       ORDER BY created_at DESC`,
    )
    return res.json({
      users: rows.map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role,
        createdAt: row.created_at,
      })),
    })
  }),
)

router.get(
  '/stats',
  requireAuth,
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const [[bookCount]] = await pool.query(
      'SELECT COUNT(*) AS count FROM books',
    )
    const [[orderCount]] = await pool.query(
      'SELECT COUNT(*) AS count FROM orders',
    )
    const [[userCount]] = await pool.query(
      'SELECT COUNT(*) AS count FROM users',
    )
    const [[revenue]] = await pool.query(
      'SELECT COALESCE(SUM(total), 0) AS total FROM orders',
    )

    return res.json({
      stats: {
        books: Number(bookCount.count),
        orders: Number(orderCount.count),
        users: Number(userCount.count),
        revenue: Number(revenue.total),
      },
    })
  }),
)

export default router
