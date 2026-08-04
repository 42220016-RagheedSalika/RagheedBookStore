export function mapBook(row) {
  if (!row) return null
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    price: Number(row.price),
    category: row.category,
    rating: Number(row.rating),
    pages: Number(row.pages),
    inStock: Boolean(row.in_stock),
    coverColor: row.cover_color,
    description: row.description,
  }
}

export function calcTotals(items) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  )
  const shipping = itemCount === 0 ? 0 : subtotal >= 50 ? 0 : 4.99
  const tax = Number((subtotal * 0.08).toFixed(2))
  const total = Number((subtotal + shipping + tax).toFixed(2))
  return {
    itemCount,
    subtotal: Number(subtotal.toFixed(2)),
    shipping,
    tax,
    total,
  }
}

export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}
