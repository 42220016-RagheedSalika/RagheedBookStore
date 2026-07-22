import { Link } from 'react-router-dom'
import { books } from '../data/books'
import BookCover from '../components/BookCover'

export default function Home() {
  const featured = books.slice(0, 3)

  return (
    <div>
      <section className="relative overflow-hidden bg-hero-grain">
        <div className="page-shell grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <p className="font-display text-5xl font-semibold tracking-tight text-ink-900 sm:text-6xl lg:text-7xl">
              RagheedBookStore
            </p>
            <h1 className="mt-4 max-w-xl text-xl font-medium text-ink-800 sm:text-2xl">
              Find your next chapter — browse, search, and buy books online.
            </h1>
            <p className="mt-4 max-w-lg text-base text-ink-700/75">
              A student-built online bookstore with a clean catalog, responsive
              layout, and a cart ready for checkout.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/books" className="btn-primary">
                Browse books
              </Link>
              <Link to="/about" className="btn-secondary">
                About the project
              </Link>
            </div>
          </div>

          <div className="relative mx-auto grid w-full max-w-md grid-cols-3 gap-3 sm:gap-4">
            {featured.map((book, index) => (
              <div
                key={book.id}
                className={`transition duration-500 ${
                  index === 1 ? 'translate-y-4 sm:translate-y-6' : ''
                }`}
              >
                <BookCover
                  title={book.title}
                  author={book.author}
                  color={book.coverColor}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell">
        <h2 className="section-title">Featured this week</h2>
        <p className="section-lead">
          A quick look at titles from the catalog. Full search and filters arrive
          on the Browse page.
        </p>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((book) => (
            <li key={book.id}>
              <Link
                to={`/books/${book.id}`}
                className="group block transition hover:-translate-y-0.5"
              >
                <BookCover
                  title={book.title}
                  author={book.author}
                  color={book.coverColor}
                  className="max-w-[180px]"
                />
                <p className="mt-3 font-display text-lg font-semibold text-ink-900 group-hover:text-sage-700">
                  {book.title}
                </p>
                <p className="text-sm text-ink-700/70">{book.author}</p>
                <p className="mt-1 text-sm font-semibold text-copper-600">
                  ${book.price.toFixed(2)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
