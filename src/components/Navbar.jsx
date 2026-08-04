import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/books', label: 'Browse' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { itemCount } = useCart()
  const { user, isAuthenticated, isAdmin, logout } = useAuth()

  return (
    <header className="sticky top-0 z-40 border-b border-ink-900/10 bg-mist-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="group flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 text-sm font-display font-semibold text-mist-50 transition group-hover:bg-sage-700"
          >
            RB
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink-900">
            RagheedBookStore
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-sage-100 text-sage-700'
                    : 'text-ink-700 hover:bg-ink-900/5 hover:text-ink-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-sage-100 text-sage-700'
                    : 'text-ink-700 hover:bg-ink-900/5 hover:text-ink-900'
                }`
              }
            >
              Admin
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <span className="hidden max-w-[9rem] truncate text-sm text-ink-700 sm:inline">
                {user?.name}
              </span>
              <button
                type="button"
                onClick={logout}
                className="btn-secondary px-3 py-2 text-sm"
              >
                Log out
              </button>
            </>
          ) : (
            <NavLink to="/login" className="btn-secondary px-3 py-2 text-sm">
              Log in
            </NavLink>
          )}
          <NavLink
            to="/cart"
            className="btn-secondary gap-2 px-3 py-2 text-sm"
            aria-label={`Shopping cart, ${itemCount} items`}
          >
            Cart
            <span className="rounded bg-sage-600 px-1.5 py-0.5 text-xs font-semibold text-white">
              {itemCount}
            </span>
          </NavLink>
        </div>
      </div>

      <nav
        className="flex gap-1 overflow-x-auto border-t border-ink-900/5 px-2 py-2 md:hidden"
        aria-label="Mobile"
      >
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ${
                isActive
                  ? 'bg-sage-100 text-sage-700'
                  : 'text-ink-700 hover:bg-ink-900/5'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
        {isAdmin && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ${
                isActive
                  ? 'bg-sage-100 text-sage-700'
                  : 'text-ink-700 hover:bg-ink-900/5'
              }`
            }
          >
            Admin
          </NavLink>
        )}
      </nav>
    </header>
  )
}
