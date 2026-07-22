const services = [
  {
    title: 'Browse & search',
    body: 'Filter the catalog by title, author, or category and open detailed book pages.',
  },
  {
    title: 'Shopping cart',
    body: 'Add books, update quantities, and review your subtotal before checkout.',
  },
  {
    title: 'Responsive reading desk',
    body: 'Layouts adapt from phone to desktop so browsing stays comfortable anywhere.',
  },
  {
    title: 'Curated categories',
    body: 'Fiction, technology, lifestyle, and history titles to explore in Part 2 filters.',
  },
]

export default function Services() {
  return (
    <div className="page-shell">
      <h1 className="section-title">Services & features</h1>
      <p className="section-lead">
        Everything you need for a front-end bookstore experience — discovery,
        detail pages, and cart management.
      </p>

      <ul className="mt-10 grid gap-8 sm:grid-cols-2">
        {services.map((service) => (
          <li key={service.title} className="border-l-2 border-sage-500 pl-5">
            <h2 className="font-display text-xl font-semibold text-ink-900">
              {service.title}
            </h2>
            <p className="mt-2 text-ink-700/80">{service.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
