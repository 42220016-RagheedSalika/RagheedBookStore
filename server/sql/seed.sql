USE ragheed_bookstore;

INSERT INTO books (
  id, title, author, price, category, rating, pages, in_stock, cover_color, description
) VALUES
(
  'rbs-001',
  'The Quiet Library',
  'Maya Ellison',
  18.99,
  'Fiction',
  4.7,
  312,
  1,
  '#486b4b',
  'A novel about a town librarian who discovers letters hidden in returned books, each leading her closer to a decades-old mystery.'
),
(
  'rbs-002',
  'Algorithms of Everyday Life',
  'Noah Patel',
  24.50,
  'Technology',
  4.5,
  268,
  1,
  '#243044',
  'A practical guide to the patterns behind search, recommendations, and decisions we make every day.'
),
(
  'rbs-003',
  'Coastal Gardens',
  'Lina Ortega',
  21.00,
  'Lifestyle',
  4.4,
  196,
  1,
  '#8f5730',
  'Design ideas and planting plans for gardens shaped by salt air, wind, and changing seasons.'
),
(
  'rbs-004',
  'Stars Over Aleppo',
  'Karim Haddad',
  16.75,
  'History',
  4.8,
  240,
  1,
  '#3a563c',
  'Stories of astronomers, traders, and travelers who mapped the night sky from the ancient Levant.'
),
(
  'rbs-005',
  'React in Motion',
  'Sara Nguyen',
  29.99,
  'Technology',
  4.6,
  354,
  1,
  '#1a2332',
  'Build responsive interfaces with modern React patterns, routing, and accessible UI design.'
),
(
  'rbs-006',
  'Bread & Patience',
  'Elena Rossi',
  19.25,
  'Lifestyle',
  4.3,
  184,
  1,
  '#b07040',
  'A baking journal that turns flour, water, and time into rituals worth sharing.'
),
(
  'rbs-007',
  'Night Train to Tripoli',
  'Yasmin Farouk',
  17.50,
  'Fiction',
  4.2,
  278,
  1,
  '#334155',
  'A suspense novel about strangers sharing a compartment whose secrets unravel before dawn.'
),
(
  'rbs-008',
  'Design Systems at Work',
  'Omar Khalil',
  27.00,
  'Technology',
  4.5,
  220,
  1,
  '#5c845f',
  'How teams ship consistent UI with tokens, components, and documentation that people actually use.'
),
(
  'rbs-009',
  'Markets of the Silk Road',
  'Hana Suleiman',
  22.40,
  'History',
  4.6,
  301,
  0,
  '#8f5730',
  'Trade, spices, and stories along the routes that connected East and West for centuries.'
),
(
  'rbs-010',
  'Morning Pages',
  'Claire Bennett',
  14.99,
  'Lifestyle',
  4.1,
  128,
  1,
  '#486b4b',
  'A guided journal for creative habits, reflection, and small daily wins.'
),
(
  'rbs-011',
  'The Cartographer''s Daughter',
  'Isabel Moreau',
  20.00,
  'Fiction',
  4.9,
  336,
  1,
  '#243044',
  'When an unfinished map surfaces in Marseille, a family legend becomes a race across forgotten ports.'
),
(
  'rbs-012',
  'CSS Layout Lab',
  'Daniel Cho',
  23.75,
  'Technology',
  4.4,
  210,
  1,
  '#3a563c',
  'Hands-on exercises for Flexbox, Grid, and responsive patterns that hold up in real products.'
)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  author = VALUES(author),
  price = VALUES(price),
  category = VALUES(category),
  rating = VALUES(rating),
  pages = VALUES(pages),
  in_stock = VALUES(in_stock),
  cover_color = VALUES(cover_color),
  description = VALUES(description);
