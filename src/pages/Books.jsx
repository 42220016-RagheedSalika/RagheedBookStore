import { useEffect, useState } from 'react'
import BookCard from '../components/BookCard'
import { fetchBooks } from '../api/bookstore'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'title', label: 'Title A–Z' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
]

const defaultCategories = ['All', 'Fiction', 'Technology', 'Lifestyle', 'History']

export default function Books() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [results, setResults] = useState([])
  const [categories, setCategories] = useState(defaultCategories)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    const timer = window.setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const data = await fetchBooks({ query, category, sort })
        if (cancelled) return
        setResults(data.books || [])
        if (Array.isArray(data.categories) && data.categories.length) {
          setCategories(data.categories)
        }
      } catch (err) {
        if (!cancelled) {
          setResults([])
          setError(err.message || 'Could not load books.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }, 200)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [query, category, sort])

  return (
    <div className="page-shell">
      <h1 className="section-title">Browse books</h1>
      <p className="section-lead">
        Search, filter by category, and sort the catalog. Add titles to your cart
        or open a book for full details.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-end">
        <label className="block">
          <span className="text-sm font-medium text-ink-800">Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Titles, authors, categories…"
            className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-4 py-2.5 text-ink-900 outline-none ring-sage-500 placeholder:text-ink-700/40 focus:ring-2"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-ink-800">Sort</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="mt-1.5 w-full rounded-md border border-ink-900/15 bg-white px-3 py-2.5 text-ink-900 outline-none ring-sage-500 focus:ring-2 lg:min-w-[12rem]"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className="btn-secondary h-[42px] self-end"
          onClick={() => {
            setQuery('')
            setCategory('All')
            setSort('featured')
          }}
        >
          Reset
        </button>
      </div>

      <div
        className="mt-5 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setCategory(name)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              category === name
                ? 'bg-sage-600 text-white'
                : 'bg-white text-ink-700 ring-1 ring-ink-900/10 hover:bg-mist-100'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-ink-700/70">
        {loading
          ? 'Loading books…'
          : `Showing ${results.length} book${results.length === 1 ? '' : 's'}${
              category !== 'All' ? ` in ${category}` : ''
            }`}
      </p>

      {error && (
        <p className="mt-4 text-sm font-medium text-copper-600" role="alert">
          {error} Make sure the API is running on the configured VITE_API_URL.
        </p>
      )}

      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((book) => (
          <li key={book.id}>
            <BookCard book={book} />
          </li>
        ))}
      </ul>

      {!loading && !error && results.length === 0 && (
        <p className="mt-10 text-ink-700/70">
          No books matched your filters. Try another search or category.
        </p>
      )}
    </div>
  )
}
