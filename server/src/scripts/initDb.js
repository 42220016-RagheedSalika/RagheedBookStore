import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const sqlDir = path.join(__dirname, '../../sql')

async function runSqlFile(connection, fileName) {
  const fullPath = path.join(sqlDir, fileName)
  const sql = fs.readFileSync(fullPath, 'utf8')
  await connection.query(sql)
  console.log(`Ran ${fileName}`)
}

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  })

  try {
    await runSqlFile(connection, 'schema.sql')
    await runSqlFile(connection, 'seed.sql')
    console.log('Database ready.')
  } finally {
    await connection.end()
  }
}

main().catch((error) => {
  console.error('db:init failed:', error.message)
  process.exit(1)
})
