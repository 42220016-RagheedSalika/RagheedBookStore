import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-ink-900/10 bg-ink-900 text-mist-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-xl font-semibold">RagheedBookStore</p>
          <p className="mt-2 max-w-xs text-sm text-mist-100/70">
            An online bookstore for browsing, searching, and purchasing your next
            read.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sage-400">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm text-mist-100/80">
            <li>
              <Link className="hover:text-white" to="/books">
                Browse books
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/about">
                About us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sage-400">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm text-mist-100/80">
            <li>hello@ragheedbookstore.demo</li>
            <li>
              <Link className="hover:text-white" to="/contact">
                Send a message
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-mist-100/50">
        © {new Date().getFullYear()} RagheedBookStore · Web Advanced Phase 1 project
      </div>
    </footer>
  )
}
