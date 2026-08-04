import { Router } from 'express'
import { body, param } from 'express-validator'
import pool from '../db.js'
import { asyncHandler, calcTotals } from '../utils.js'
import { requireAuth, requireAdmin, validate } from '../middleware/auth.js'

const router = Router()

function mapOrder(row, items = []) {
  return {
    id: row.id,
    userId: row.user_id != null ? Number(row.user_id) : undefined,
    createdAt: row.created_at,
    customer: {
      fullName: row.full_name,
      email: row.email,
      phone: row.phone || '',
      address: row.address,
      city: row.city || '',
      payment: row.payment,
    },
    items: items.map((item) => ({
      id: item.book_id,
      title: item.title,
      price: Number(item.unit_price),
      quantity: Number(item.quantity),
    })),
    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping),
    tax: Number(row.tax),
    total: Number(row.total),
  }
}

async function loadOrderItems(orderId) {
  const [items] = await pool.query(
    `SELECT book_id, title, unit_price, quantity
     FROM order_items
     WHERE order_id = :orderId`,
    { orderId },
  )
  return items
}

router.post(
  '/',
  requireAuth,
  body('customer.fullName').trim().isLength({ min: 2 }).withMessage('Full name is required.'),
  body('customer.email').isEmail().normalizeEmail().withMessage('Valid email is required.'),
  body('customer.address').trim().isLength({ min: 3 }).withMessage('Address is required.'),
  body('customer.phone').optional({ nullable: true }).isString(),
  body('customer.city').optional({ nullable: true }).isString(),
  body('customer.payment').isIn(['card', 'cash']).withMessage('Payment must be card or cash.'),
  body('items').isArray({ min: 1 }).withMessage('Order must include at least one item.'),
  body('items.*.id').trim().notEmpty().withMessage('Each item needs a book id.'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1.'),
  validate,
  asyncHandler(async (req, res) => {
    const customer = req.body.customer
    const requestedItems = req.body.items

    const connection = await pool.getConnection()
    try {
      await connection.beginTransaction()

      const lineItems = []
      for (const item of requestedItems) {
        const [rows] = await connection.query(
          'SELECT id, title, price, in_stock FROM books WHERE id = :id LIMIT 1 FOR UPDATE',
          { id: item.id },
        )
        const book = rows[0]
        if (!book) {
          await connection.rollback()
          return res.status(400).json({ error: `Book not found: ${item.id}` })
        }
        if (!book.in_stock) {
          await connection.rollback()
          return res.status(400).json({ error: `"${book.title}" is out of stock.` })
        }
        lineItems.push({
          bookId: book.id,
          title: book.title,
          unitPrice: Number(book.price),
          quantity: Number(item.quantity),
        })
      }

      const totals = calcTotals(lineItems)
      const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`

      await connection.query(
        `INSERT INTO orders (
          id, user_id, full_name, email, phone, address, city, payment,
          subtotal, shipping, tax, total
        ) VALUES (
          :id, :userId, :fullName, :email, :phone, :address, :city, :payment,
          :subtotal, :shipping, :tax, :total
        )`,
        {
          id: orderId,
          userId: req.user.id,
          fullName: customer.fullName.trim(),
          email: customer.email,
          phone: customer.phone?.trim() || null,
          address: customer.address.trim(),
          city: customer.city?.trim() || null,
          payment: customer.payment,
          subtotal: totals.subtotal,
          shipping: totals.shipping,
          tax: totals.tax,
          total: totals.total,
        },
      )

      for (const item of lineItems) {
        await connection.query(
          `INSERT INTO order_items (order_id, book_id, title, unit_price, quantity)
           VALUES (:orderId, :bookId, :title, :unitPrice, :quantity)`,
          {
            orderId,
            bookId: item.bookId,
            title: item.title,
            unitPrice: item.unitPrice,
            quantity: item.quantity,
          },
        )
      }

      await connection.commit()

      const [orderRows] = await pool.query(
        'SELECT * FROM orders WHERE id = :id LIMIT 1',
        { id: orderId },
      )
      const items = await loadOrderItems(orderId)
      return res.status(201).json({ order: mapOrder(orderRows[0], items) })
    } catch (error) {
      await connection.rollback()
      throw error
    } finally {
      connection.release()
    }
  }),
)

router.get(
  '/',
  requireAuth,
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const [rows] = await pool.query(
      'SELECT * FROM orders ORDER BY created_at DESC',
    )
    const orders = []
    for (const row of rows) {
      const items = await loadOrderItems(row.id)
      orders.push(mapOrder(row, items))
    }
    return res.json({ orders })
  }),
)

router.get(
  '/mine',
  requireAuth,
  asyncHandler(async (req, res) => {
    const [rows] = await pool.query(
      'SELECT * FROM orders WHERE user_id = :userId ORDER BY created_at DESC',
      { userId: req.user.id },
    )
    const orders = []
    for (const row of rows) {
      const items = await loadOrderItems(row.id)
      orders.push(mapOrder(row, items))
    }
    return res.json({ orders })
  }),
)

router.get(
  '/:id',
  requireAuth,
  param('id').trim().notEmpty(),
  validate,
  asyncHandler(async (req, res) => {
    const [rows] = await pool.query(
      'SELECT * FROM orders WHERE id = :id LIMIT 1',
      { id: req.params.id },
    )
    const row = rows[0]
    if (!row) {
      return res.status(404).json({ error: 'Order not found.' })
    }
    if (Number(row.user_id) !== Number(req.user.id) && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'You do not have access to this order.' })
    }
    const items = await loadOrderItems(row.id)
    return res.json({ order: mapOrder(row, items) })
  }),
)

export default router
