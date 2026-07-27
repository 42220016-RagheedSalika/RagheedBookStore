export default function About() {
  return (
    <div className="page-shell max-w-3xl">
      <h1 className="section-title">About RagheedBookStore</h1>
      <p className="section-lead">
        RagheedBookStore is an online bookstore frontend built for a Web Advanced
        course project. It demonstrates React routing, responsive UI, and a
        realistic browse-to-cart shopping flow.
      </p>

      <div className="mt-10 space-y-6 text-ink-700/85">
        <section>
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            The problem
          </h2>
          <p className="mt-2">
            Readers need a simple way to discover books, compare titles, and add
            purchases to a cart without clutter. RagheedBookStore focuses on clarity:
            search the catalog, open a book page, and manage a cart.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            Project goals
          </h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>Apply React.js and component-based UI design</li>
            <li>Ship at least five pages with responsive layouts</li>
            <li>Practice Git version control and deployment</li>
            <li>Document setup and screenshots in the README</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            Team
          </h2>
          <p className="mt-2">
            Developed by Ragheed Salika (GitHub:{' '}
            <a
              className="font-medium text-sage-700 hover:text-sage-600"
              href="https://github.com/42220016-RagheedSalika/RagheedBookStore"
              target="_blank"
              rel="noreferrer"
            >
              42220016-RagheedSalika/RagheedBookStore
            </a>
            ). Live demo on{' '}
            <a
              className="font-medium text-sage-700 hover:text-sage-600"
              href="https://42220016-RagheedSalika.github.io/RagheedBookStore/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Pages
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
