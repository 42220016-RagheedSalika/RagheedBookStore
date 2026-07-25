const services = [
  {
    title: 'Browse & search',
    body: 'Search by title or author, filter by category, and sort by price or rating.',
  },
  {
    title: 'Shopping cart',
    body: 'Add books with quantity controls, review shipping and tax, and edit your bag anytime.',
  },
  {
    title: 'Demo checkout',
    body: 'Enter shipping details, choose a payment method, and place a local demo order.',
  },
  {
    title: 'Responsive reading desk',
    body: 'Layouts adapt from phone to desktop so browsing stays comfortable anywhere.',
  },
]

export default function Services() {
  return (
    <div className="page-shell">
      <h1 className="section-title">Services & features</h1>
      <p className="section-lead">
        Everything you need for a front-end bookstore experience — discovery,
        detail pages, cart management, and checkout.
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
