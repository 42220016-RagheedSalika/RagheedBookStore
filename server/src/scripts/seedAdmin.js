import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'
import pool from '../db.js'

dotenv.config()

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@ragheedbookstore.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin123!'
const ADMIN_NAME = process.env.ADMIN_NAME || 'Bookstore Admin'

async function seedAdmin() {
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10)
  const [existing] = await pool.query(
    'SELECT id FROM users WHERE email = :email LIMIT 1',
    { email: ADMIN_EMAIL },
  )

  if (existing.length) {
    await pool.query(
      `UPDATE users
       SET name = :name, password_hash = :passwordHash, role = 'admin'
       WHERE email = :email`,
      {
        name: ADMIN_NAME,
        passwordHash,
        email: ADMIN_EMAIL,
      },
    )
    console.log(`Updated admin user: ${ADMIN_EMAIL}`)
  } else {
    await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES (:name, :email, :passwordHash, 'admin')`,
      {
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        passwordHash,
      },
    )
    console.log(`Created admin user: ${ADMIN_EMAIL}`)
  }
}

seedAdmin()
  .then(async () => {
    await pool.end()
  })
  .catch(async (error) => {
    console.error('seed:admin failed:', error.message)
    await pool.end()
    process.exit(1)
  })
