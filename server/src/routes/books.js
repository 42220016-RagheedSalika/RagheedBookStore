import { Router } from 'express'
import { body, param, query } from 'express-validator'
import pool from '../db.js'
import { asyncHandler, mapBook } from '../utils.js'
import { requireAuth, requireAdmin, validate } from '../middleware/auth.js'

const router = Router()

const bookBody = [
  body('title').trim().isLength({ min: 1, max: 200 }).withMessage('Title is required.'),
  body('author').trim().isLength({ min: 1, max: 160 }).withMessage('Author is required.'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number.'),
  body('category').trim().isLength({ min: 1, max: 80 }).withMessage('Category is required.'),
  body('rating').optional().isFloat({ min: 0, max: 5 }),
  body('pages').optional().isInt({ min: 0 }),
  body('inStock').optional().isBoolean(),
  body('coverColor').optional().isString().isLength({ max: 16 }),
  body('description').trim().isLength({ min: 1 }).withMessage('Description is required.'),
]

router.get(
  '/',
  query('q').optional().isString(),
  query('category').optional().isString(),
  query('sort').optional().isString(),
  validate,
  asyncHandler(async (req, res) => {
    const q = String(req.query.q || '').trim().toLowerCase()
    const category = String(req.query.category || 'All')
    const sort = String(req.query.sort || 'featured')

    let sql = 'SELECT * FROM books WHERE 1=1'
    const params = {}

    if (category && category !== 'All') {
      sql += ' AND category = :category'
      params.category = category
    }

    if (q) {
      sql += ` AND (
        LOWER(title) LIKE :q
        OR LOWER(author) LIKE :q
        OR LOWER(category) LIKE :q
      )`
      params.q = `%${q}%`
    }

    switch (sort) {
      case 'price-asc':
        sql += ' ORDER BY price ASC'
        break
      case 'price-desc':
        sql += ' ORDER BY price DESC'
        break
      case 'rating':
        sql += ' ORDER BY rating DESC'
        break
      case 'title':
        sql += ' ORDER BY title ASC'
        break
      default:
        sql += ' ORDER BY id ASC'
        break
    }

    const [rows] = await pool.query(sql, params)
    const books = rows.map(mapBook)

    const [categoryRows] = await pool.query(
      'SELECT DISTINCT category FROM books ORDER BY category ASC',
    )
    const categories = ['All', ...categoryRows.map((row) => row.category)]

    return res.json({ books, categories })
  }),
)

router.get(
  '/:id',
  param('id').trim().notEmpty(),
  validate,
  asyncHandler(async (req, res) => {
    const [rows] = await pool.query(
      'SELECT * FROM books WHERE id = :id LIMIT 1',
      { id: req.params.id },
    )
    const book = mapBook(rows[0])
    if (!book) {
      return res.status(404).json({ error: 'Book not found.' })
    }
    return res.json({ book })
  }),
)

router.post(
  '/',
  requireAuth,
  requireAdmin,
  body('id')
    .optional()
    .trim()
    .matches(/^[a-z0-9-]+$/i)
    .withMessage('id must be alphanumeric/dashes.'),
  ...bookBody,
  validate,
  asyncHandler(async (req, res) => {
    const id =
      req.body.id?.trim() ||
      `rbs-${Date.now().toString(36)}`

    const [existing] = await pool.query(
      'SELECT id FROM books WHERE id = :id LIMIT 1',
      { id },
    )
    if (existing.length) {
      return res.status(409).json({ error: 'A book with this id already exists.' })
    }

    await pool.query(
      `INSERT INTO books (
        id, title, author, price, category, rating, pages, in_stock, cover_color, description
      ) VALUES (
        :id, :title, :author, :price, :category, :rating, :pages, :inStock, :coverColor, :description
      )`,
      {
        id,
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        price: Number(req.body.price),
        category: req.body.category.trim(),
        rating: Number(req.body.rating ?? 0),
        pages: Number(req.body.pages ?? 0),
        inStock: req.body.inStock === false || req.body.inStock === 0 ? 0 : 1,
        coverColor: req.body.coverColor || '#243044',
        description: req.body.description.trim(),
      },
    )

    const [rows] = await pool.query(
      'SELECT * FROM books WHERE id = :id LIMIT 1',
      { id },
    )
    return res.status(201).json({ book: mapBook(rows[0]) })
  }),
)

router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  param('id').trim().notEmpty(),
  ...bookBody,
  validate,
  asyncHandler(async (req, res) => {
    const [existing] = await pool.query(
      'SELECT id FROM books WHERE id = :id LIMIT 1',
      { id: req.params.id },
    )
    if (!existing.length) {
      return res.status(404).json({ error: 'Book not found.' })
    }

    await pool.query(
      `UPDATE books SET
        title = :title,
        author = :author,
        price = :price,
        category = :category,
        rating = :rating,
        pages = :pages,
        in_stock = :inStock,
        cover_color = :coverColor,
        description = :description
      WHERE id = :id`,
      {
        id: req.params.id,
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        price: Number(req.body.price),
        category: req.body.category.trim(),
        rating: Number(req.body.rating ?? 0),
        pages: Number(req.body.pages ?? 0),
        inStock: req.body.inStock === false || req.body.inStock === 0 ? 0 : 1,
        coverColor: req.body.coverColor || '#243044',
        description: req.body.description.trim(),
      },
    )

    const [rows] = await pool.query(
      'SELECT * FROM books WHERE id = :id LIMIT 1',
      { id: req.params.id },
    )
    return res.json({ book: mapBook(rows[0]) })
  }),
)

router.delete(
  '/:id',
  requireAuth,
  requireAdmin,
  param('id').trim().notEmpty(),
  validate,
  asyncHandler(async (req, res) => {
    const [result] = await pool.query(
      'DELETE FROM books WHERE id = :id',
      { id: req.params.id },
    )
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Book not found.' })
    }
    return res.status(204).send()
  }),
)

export default router
