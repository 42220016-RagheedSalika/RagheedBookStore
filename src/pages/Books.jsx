import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { searchBooks } from '../data/books'
import BookCover from '../components/BookCover'

export default function Books() {
  const [query, setQuery] = useState('')
  const results = useMemo(() => searchBooks(query), [query])

  return (
    <div className="page-shell">
      <h1 className="section-title">Browse books</h1>
      <p className="section-lead">
        Search by title, author, or category. Open any book for details and add
        it to your cart.
      </p>

      <label className="mt-8 block max-w-xl">
        <span className="sr-only">Search books</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search titles, authors, categories…"
          className="w-full rounded-md border border-ink-900/15 bg-white px-4 py-3 text-ink-900 outline-none ring-sage-500 placeholder:text-ink-700/40 focus:ring-2"
        />
      </label>

      <p className="mt-4 text-sm text-ink-700/70">
        Showing {results.length} book{results.length === 1 ? '' : 's'}
      </p>

      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((book) => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`} className="group block">
              <BookCover
                title={book.title}
                author={book.author}
                color={book.coverColor}
                className="max-w-[200px]"
              />
              <p className="mt-3 font-display text-xl font-semibold text-ink-900 group-hover:text-sage-700">
                {book.title}
              </p>
              <p className="text-sm text-ink-700/70">
                {book.author} · {book.category}
              </p>
              <p className="mt-1 font-semibold text-copper-600">
                ${book.price.toFixed(2)}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {results.length === 0 && (
        <p className="mt-10 text-ink-700/70">
          No books matched “{query}”. Try another keyword.
        </p>
      )}
    </div>
  )
}
