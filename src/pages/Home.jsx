import { Link } from 'react-router-dom'
import { books } from '../data/books'
import BookCover from '../components/BookCover'
import BookCard from '../components/BookCard'

export default function Home() {
  const featured = books.filter((book) => book.inStock).slice(0, 3)
  const bestsellers = [...books]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)

  return (
    <div>
      <section className="relative overflow-hidden bg-hero-grain">
        <div className="page-shell grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="animate-fade-up">
            <p className="font-display text-5xl font-semibold tracking-tight text-ink-900 sm:text-6xl lg:text-7xl">
              RagheedBookStore
            </p>
            <h1 className="mt-4 max-w-xl text-xl font-medium text-ink-800 sm:text-2xl">
              Find your next chapter — browse, search, and buy books online.
            </h1>
            <p className="mt-4 max-w-lg text-base text-ink-700/75">
              Search the catalog, filter by category, manage your cart, and
              complete a demo checkout in minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/books" className="btn-primary">
                Browse books
              </Link>
              <Link to="/cart" className="btn-secondary">
                View cart
              </Link>
            </div>
          </div>

          <div className="relative mx-auto grid w-full max-w-md grid-cols-3 gap-3 sm:gap-4">
            {featured.map((book, index) => (
              <Link
                key={book.id}
                to={`/books/${book.id}`}
                className={`block transition duration-500 hover:-translate-y-1 ${
                  index === 1 ? 'translate-y-4 sm:translate-y-6' : ''
                }`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <BookCover
                  title={book.title}
                  author={book.author}
                  color={book.coverColor}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell">
        <h2 className="section-title">Top rated</h2>
        <p className="section-lead">
          Reader favorites from fiction, technology, lifestyle, and history.
        </p>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {bestsellers.map((book) => (
            <li key={book.id}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Link to="/books" className="btn-secondary">
            See full catalog
          </Link>
        </div>
      </section>
    </div>
  )
}
