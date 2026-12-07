# Portfolio implementation and design plan

## Product and deployment

Create a responsive, self-contained static portfolio for Ogunbanjo Oladayo Ayomide using React JSX, Vite, and Tailwind CSS. Routes are `/`, `/about`, `/work`, `/faq`, and `/contact`, with a long-form home page, persistent responsive navigation, individual scrolling pages, direct project links, FAQ answers, and a replaceable portrait slot. Do not invent clients, metrics, dates, or project outcomes. Keep wording in the owner's first person and make project cards factual, spare, and editable.

The selected work links are stored in `src/data/projects.js`. The supplied WhatsApp number is formatted as +2349064532176 for the `wa.me` link. The Contact page message form opens WhatsApp and does not store messages. Skills are grouped by discipline, not represented by loading meters. Use local/system font stacks and local public assets only so the website's runtime content can be served by Vercel without third-party font or database dependencies.

Deploy as a static Vite app to Vercel: `pnpm build`, output `dist`, and a client-side rewrite for the React Router pages in `vercel.json`. No Vercel deployment credential or Vercel-linked Git repository is configured in the workspace; actual account deployment requires connecting one. The Manus preview remains available during development, but the intended public host is Vercel.

## Design direction

Three less-common visual alternatives considered: cobalt field-notes portfolio (0.08); stark ink and citrus Swiss editorial (0.05); paper-and-graphite project index with cobalt marks (0.03). **Chosen:** a personal field-notes portfolio: paper-white background, dark ink, cobalt details, and compact, asymmetric content. Replace repeated feature-card language and decorative gradient tiles with direct first-person writing, a real project index, and restrained typography.

- **Design Movement:** independent design/engineering field notes, not a generic agency landing page.
- **Core Principles:** specific personal copy; visible work before filler; quiet page structure; direct contact.
- **Color Philosophy:** warm off-white and dark ink keep the reading comfortable, while cobalt distinguishes links and navigation.
- **Layout Paradigm:** text-led introduction, a portrait alongside it, and a vertically structured project index with metadata rather than a repeated wall of cards.
- **Signature Elements:** OA monogram; small section coordinates; blue side rules and underlined work links.
- **Interaction Philosophy:** one-tap route navigation, direct live-project links, and FAQ answers in accessible disclosure controls.
- **Animation:** minimal; no looping effects or animated skill lines.
- **Typography System:** local system sans for body and a system serif for brief italic emphasis; bold headings with comfortable line length.
- **Brand Essence:** a full-stack engineer and project writer/graphic designer presenting the work in a straightforward, personal way; personality: curious, capable, direct.
- **Brand Voice:** first person, concise, concrete. Example lines: “I build web apps, write about projects, and make graphics.” “If you have a role or project in mind, message me directly.”
- **Wordmark & Logo:** local OA monogram followed by the owner's full name.
- **Signature Brand Color:** cobalt blue `#3159C9`.

## Project structure

- `src/main.jsx`: application mount and BrowserRouter.
- `src/App.jsx`: shared shell, routes, and page titles.
- `src/components/`: navigation, portrait frame, project row, accessible FAQ, contact CTA, and section title.
- `src/pages/`: Home, About, Work, FAQ, and Contact.
- `src/data/projects.js` and `src/data/faqs.js`: editable work links and Q&A.
- `src/index.css` and `tailwind.config.js`: local font stack, color palette, focus styles, and responsive utilities.
- `public/`: favicon/monogram, replaceable portrait placeholder, and route manifest.
- `vercel.json`: Vercel Vite build and route fallback.
- `README.md`: Vercel deployment and portrait update instructions.
