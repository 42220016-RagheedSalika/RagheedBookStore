import { useCallback, useEffect, useState } from 'react'
import {
  createBook,
  deleteBook,
  fetchAdminStats,
  fetchAdminUsers,
  fetchAllOrders,
  fetchBooks,
  updateBook,
} from '../api/bookstore'

const emptyBookForm = {
  id: '',
  title: '',
  author: '',
  price: '',
  category: 'Fiction',
  rating: '4.0',
  pages: '200',
  inStock: true,
  coverColor: '#243044',
  description: '',
}

const categories = ['Fiction', 'Technology', 'Lifestyle', 'History']

export default function Admin() {
  const [tab, setTab] = useState('books')
  const [stats, setStats] = useState(null)
  const [books, setBooks] = useState([])
  const [orders, setOrders] = useState([])
  const [users, setUsers] = useState([])
  const [form, setForm] = useState(emptyBookForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const loadAll = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [statsData, booksData, ordersData, usersData] = await Promise.all([
        fetchAdminStats(),
        fetchBooks({ sort: 'title' }),
        fetchAllOrders(),
        fetchAdminUsers(),
      ])
      setStats(statsData.stats)
      setBooks(booksData.books || [])
      setOrders(ordersData.orders || [])
      setUsers(usersData.users || [])
    } catch (err) {
      setError(err.message || 'Failed to load admin data.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAll()
  }, [loadAll])

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const resetForm = () => {
    setForm(emptyBookForm)
    setEditingId(null)
  }

  const startEdit = (book) => {
    setEditingId(book.id)
    setForm({
      id: book.id,
      title: book.title,
      author: book.author,
      price: String(book.price),
      category: book.category,
      rating: String(book.rating),
      pages: String(book.pages),
      inStock: book.inStock,
      coverColor: book.coverColor,
      description: book.description,
    })
    setTab('books')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSave = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')
    const payload = {
      title: form.title.trim(),
      author: form.author.trim(),
      price: Number(form.price),
      category: form.category,
      rating: Number(form.rating),
      pages: Number(form.pages),
      inStock: Boolean(form.inStock),
      coverColor: form.coverColor,
      description: form.description.trim(),
    }

    try {
      if (editingId) {
        await updateBook(editingId, payload)
        setMessage(`Updated “${payload.title}”.`)
      } else {
        if (form.id.trim()) payload.id = form.id.trim()
        await createBook(payload)
        setMessage(`Created “${payload.title}”.`)
      }
      resetForm()
      await loadAll()
    } catch (err) {
      setError(err.message || 'Could not save book.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (book) => {
    const ok = window.confirm(`Delete “${book.title}”? This cannot be undone.`)
    if (!ok) return
    setError('')
    setMessage('')
    try {
      await deleteBook(book.id)
      setMessage(`Deleted “${book.title}”.`)
      if (editingId === book.id) resetForm()
      await loadAll()
    } catch (err) {
      setError(err.message || 'Could not delete book.')
    }
  }

  const tabs = [
    { id: 'books', label: 'Books' },
    { id: 'orders', label: 'Orders' },
    { id: 'users', label: 'Users' },
  ]

  return (
    <div className="page-shell">
      <h1 className="section-title">Admin panel</h1>
      <p className="section-lead">
        Manage catalog books, review customer orders, and view registered users.
      </p>

      {stats && (
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Books', value: stats.books },
            { label: 'Orders', value: stats.orders },
            { label: 'Users', value: stats.users },
            { label: 'Revenue', value: `$${Number(stats.revenue).toFixed(2)}` },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-ink-900/10 bg-white px-4 py-3"
            >
              <dt className="text-xs font-medium uppercase tracking-wide text-ink-700/60">
                {item.label}
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-ink-900">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              tab === item.id
                ? 'bg-sage-600 text-white'
                : 'bg-white text-ink-700 ring-1 ring-ink-900/10 hover:bg-mist-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading && (
        <p className="mt-6 text-ink-700/80">Loading admin data…</p>
      )}

      {error && (
        <p className="mt-4 text-sm font-medium text-copper-600" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="mt-4 text-sm font-medium text-sage-700" role="status">
          {message}
        </p>
      )}

      {!loading && tab === 'books' && (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <form className="space-y-3" onSubmit={handleSave}>
            <h2 className="font-display text-xl font-semibold text-ink-900">
              {editingId ? 'Edit book' : 'Add book'}
            </h2>
            {!editingId && (
              <label className="block">
                <span className="text-sm font-medium text-ink-800">
                  ID (optional)
                </span>
                <input
                  name="id"
                  value={form.id}
                  onChange={handleChange}
                  placeholder="rbs-013"
                  className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2 outline-none ring-sage-500 focus:ring-2"
                />
              </label>
            )}
            <label className="block">
              <span className="text-sm font-medium text-ink-800">Title</span>
              <input
                required
                name="title"
                value={form.title}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2 outline-none ring-sage-500 focus:ring-2"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-ink-800">Author</span>
              <input
                required
                name="author"
                value={form.author}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2 outline-none ring-sage-500 focus:ring-2"
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-ink-800">Price</span>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2 outline-none ring-sage-500 focus:ring-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-ink-800">Category</span>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2 outline-none ring-sage-500 focus:ring-2"
                >
                  {categories.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="block">
                <span className="text-sm font-medium text-ink-800">Rating</span>
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2 outline-none ring-sage-500 focus:ring-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-ink-800">Pages</span>
                <input
                  type="number"
                  min="0"
                  name="pages"
                  value={form.pages}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2 outline-none ring-sage-500 focus:ring-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-ink-800">Cover</span>
                <input
                  type="color"
                  name="coverColor"
                  value={form.coverColor}
                  onChange={handleChange}
                  className="mt-1.5 h-10 w-full rounded-md border border-ink-900/15 bg-white px-1 py-1"
                />
              </label>
            </div>
            <label className="flex items-center gap-2 text-sm text-ink-800">
              <input
                type="checkbox"
                name="inStock"
                checked={form.inStock}
                onChange={handleChange}
              />
              In stock
            </label>
            <label className="block">
              <span className="text-sm font-medium text-ink-800">Description</span>
              <textarea
                required
                name="description"
                rows={4}
                value={form.description}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2 outline-none ring-sage-500 focus:ring-2"
              />
            </label>
            <div className="flex flex-wrap gap-3 pt-1">
              <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? 'Saving…' : editingId ? 'Update book' : 'Add book'}
              </button>
              {editingId && (
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Cancel edit
                </button>
              )}
            </div>
          </form>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">
              Catalog ({books.length})
            </h2>
            <ul className="mt-4 divide-y divide-ink-900/10 rounded-lg border border-ink-900/10 bg-white">
              {books.map((book) => (
                <li
                  key={book.id}
                  className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-ink-900">{book.title}</p>
                    <p className="text-sm text-ink-700/70">
                      {book.author} · ${book.price.toFixed(2)} · {book.category}
                      {!book.inStock ? ' · Out of stock' : ''}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn-secondary px-3 py-1.5 text-xs"
                      onClick={() => startEdit(book)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-copper-600/30 bg-white px-3 py-1.5 text-xs font-semibold text-copper-600 hover:bg-copper-50"
                      onClick={() => handleDelete(book)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {!loading && tab === 'orders' && (
        <div className="mt-8">
          <h2 className="font-display text-xl font-semibold text-ink-900">
            All orders ({orders.length})
          </h2>
          {orders.length === 0 ? (
            <p className="mt-4 text-ink-700/70">No orders yet.</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="rounded-lg border border-ink-900/10 bg-white p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-ink-900">{order.id}</p>
                      <p className="text-sm text-ink-700/70">
                        {order.customer.fullName} · {order.customer.email}
                      </p>
                      <p className="text-sm text-ink-700/60">
                        {new Date(order.createdAt).toLocaleString()} ·{' '}
                        {order.customer.payment === 'card'
                          ? 'Card'
                          : 'Cash on delivery'}
                      </p>
                    </div>
                    <p className="font-display text-xl font-semibold text-copper-600">
                      ${order.total.toFixed(2)}
                    </p>
                  </div>
                  <ul className="mt-3 space-y-1 text-sm text-ink-700">
                    {order.items.map((item) => (
                      <li key={`${order.id}-${item.id}`}>
                        {item.title} × {item.quantity}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {!loading && tab === 'users' && (
        <div className="mt-8">
          <h2 className="font-display text-xl font-semibold text-ink-900">
            Users ({users.length})
          </h2>
          <div className="mt-4 overflow-x-auto rounded-lg border border-ink-900/10 bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-ink-900/10 bg-mist-50 text-ink-700">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-ink-900/5">
                    <td className="px-4 py-3 text-ink-900">{user.name}</td>
                    <td className="px-4 py-3 text-ink-700">{user.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-2 py-0.5 text-xs font-semibold ${
                          user.role === 'admin'
                            ? 'bg-sage-100 text-sage-700'
                            : 'bg-ink-900/5 text-ink-700'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ink-700/70">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
