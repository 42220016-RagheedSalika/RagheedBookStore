import { apiRequest } from './client'

export async function fetchBooks({ query = '', category = 'All', sort = 'featured' } = {}) {
  const params = new URLSearchParams()
  if (query.trim()) params.set('q', query.trim())
  if (category && category !== 'All') params.set('category', category)
  if (sort) params.set('sort', sort)
  const qs = params.toString()
  return apiRequest(`/api/books${qs ? `?${qs}` : ''}`)
}

export async function fetchBookById(id) {
  return apiRequest(`/api/books/${encodeURIComponent(id)}`)
}

export async function createOrder({ customer, items }) {
  return apiRequest('/api/orders', {
    method: 'POST',
    body: JSON.stringify({ customer, items }),
  })
}

export async function fetchOrderById(id) {
  return apiRequest(`/api/orders/${encodeURIComponent(id)}`)
}

export async function fetchAllOrders() {
  return apiRequest('/api/orders')
}

export async function createBook(book) {
  return apiRequest('/api/books', {
    method: 'POST',
    body: JSON.stringify(book),
  })
}

export async function updateBook(id, book) {
  return apiRequest(`/api/books/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(book),
  })
}

export async function deleteBook(id) {
  return apiRequest(`/api/books/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}

export async function fetchAdminStats() {
  return apiRequest('/api/admin/stats')
}

export async function fetchAdminUsers() {
  return apiRequest('/api/admin/users')
}

