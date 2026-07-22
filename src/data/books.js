/** Sample catalog — full cart/checkout logic comes in Part 2 */
export const books = [
  {
    id: 'rbs-001',
    title: 'The Quiet Library',
    author: 'Maya Ellison',
    price: 18.99,
    category: 'Fiction',
    rating: 4.7,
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
    coverColor: '#b07040',
    description:
      'A baking journal that turns flour, water, and time into rituals worth sharing.',
  },
]

export function getBookById(id) {
  return books.find((book) => book.id === id)
}

export function searchBooks(query) {
  const q = query.trim().toLowerCase()
  if (!q) return books
  return books.filter(
    (book) =>
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.category.toLowerCase().includes(q),
  )
}
