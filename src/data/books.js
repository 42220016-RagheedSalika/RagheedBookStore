/** Catalog data and helpers for RagheedBookStore */

export const categories = [
  'All',
  'Fiction',
  'Technology',
  'Lifestyle',
  'History',
]

export const books = [
  {
    id: 'rbs-001',
    title: 'The Quiet Library',
    author: 'Maya Ellison',
    price: 18.99,
    category: 'Fiction',
    rating: 4.7,
    pages: 312,
    inStock: true,
    coverColor: '#486b4b',
    description:
      'A novel about a town librarian who discovers letters hidden in returned books, each leading her closer to a decades-old mystery.',
  },
  {
    id: 'rbs-002',
    title: 'Algorithms of Everyday Life',
    author: 'Noah Patel',
    price: 24.5,
    category: 'Technology',
    rating: 4.5,
    pages: 268,
    inStock: true,
    coverColor: '#243044',
    description:
      'A practical guide to the patterns behind search, recommendations, and decisions we make every day.',
  },
  {
    id: 'rbs-003',
    title: 'Coastal Gardens',
    author: 'Lina Ortega',
    price: 21.0,
    category: 'Lifestyle',
    rating: 4.4,
    pages: 196,
    inStock: true,
    coverColor: '#8f5730',
    description:
      'Design ideas and planting plans for gardens shaped by salt air, wind, and changing seasons.',
  },
  {
    id: 'rbs-004',
    title: 'Stars Over Aleppo',
    author: 'Karim Haddad',
    price: 16.75,
    category: 'History',
    rating: 4.8,
    pages: 240,
    inStock: true,
    coverColor: '#3a563c',
    description:
      'Stories of astronomers, traders, and travelers who mapped the night sky from the ancient Levant.',
  },
  {
    id: 'rbs-005',
    title: 'React in Motion',
    author: 'Sara Nguyen',
    price: 29.99,
    category: 'Technology',
    rating: 4.6,
    pages: 354,
    inStock: true,
    coverColor: '#1a2332',
    description:
      'Build responsive interfaces with modern React patterns, routing, and accessible UI design.',
  },
  {
    id: 'rbs-006',
    title: 'Bread & Patience',
    author: 'Elena Rossi',
    price: 19.25,
    category: 'Lifestyle',
    rating: 4.3,
    pages: 184,
    inStock: true,
    coverColor: '#b07040',
    description:
      'A baking journal that turns flour, water, and time into rituals worth sharing.',
  },
  {
    id: 'rbs-007',
    title: 'Night Train to Tripoli',
    author: 'Yasmin Farouk',
    price: 17.5,
    category: 'Fiction',
    rating: 4.2,
    pages: 278,
    inStock: true,
    coverColor: '#334155',
    description:
      'A suspense novel about strangers sharing a compartment whose secrets unravel before dawn.',
  },
  {
    id: 'rbs-008',
    title: 'Design Systems at Work',
    author: 'Omar Khalil',
    price: 27.0,
    category: 'Technology',
    rating: 4.5,
    pages: 220,
    inStock: true,
    coverColor: '#5c845f',
    description:
      'How teams ship consistent UI with tokens, components, and documentation that people actually use.',
  },
  {
    id: 'rbs-009',
    title: 'Markets of the Silk Road',
    author: 'Hana Suleiman',
    price: 22.4,
    category: 'History',
    rating: 4.6,
    pages: 301,
    inStock: false,
    coverColor: '#8f5730',
    description:
      'Trade, spices, and stories along the routes that connected East and West for centuries.',
  },
  {
    id: 'rbs-010',
    title: 'Morning Pages',
    author: 'Claire Bennett',
    price: 14.99,
    category: 'Lifestyle',
    rating: 4.1,
    pages: 128,
    inStock: true,
    coverColor: '#486b4b',
    description:
      'A guided journal for creative habits, reflection, and small daily wins.',
  },
  {
    id: 'rbs-011',
    title: 'The Cartographer’s Daughter',
    author: 'Isabel Moreau',
    price: 20.0,
    category: 'Fiction',
    rating: 4.9,
    pages: 336,
    inStock: true,
    coverColor: '#243044',
    description:
      'When an unfinished map surfaces in Marseille, a family legend becomes a race across forgotten ports.',
  },
  {
    id: 'rbs-012',
    title: 'CSS Layout Lab',
    author: 'Daniel Cho',
    price: 23.75,
    category: 'Technology',
    rating: 4.4,
    pages: 210,
    inStock: true,
    coverColor: '#3a563c',
    description:
      'Hands-on exercises for Flexbox, Grid, and responsive patterns that hold up in real products.',
  },
]

export function getBookById(id) {
  return books.find((book) => book.id === id)
}

export function getCategories() {
  return categories
}

export function filterBooks({ query = '', category = 'All', sort = 'featured' } = {}) {
  const q = query.trim().toLowerCase()

  let results = books.filter((book) => {
    const matchesCategory = category === 'All' || book.category === category
    const matchesQuery =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.category.toLowerCase().includes(q)
    return matchesCategory && matchesQuery
  })

  switch (sort) {
    case 'price-asc':
      results = [...results].sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      results = [...results].sort((a, b) => b.price - a.price)
      break
    case 'rating':
      results = [...results].sort((a, b) => b.rating - a.rating)
      break
    case 'title':
      results = [...results].sort((a, b) => a.title.localeCompare(b.title))
      break
    default:
      break
  }

  return results
}

/** @deprecated use filterBooks — kept for compatibility */
export function searchBooks(query) {
  return filterBooks({ query })
}
