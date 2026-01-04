# Abdullah Al Sami Portfolio

A modern personal portfolio built with Next.js. It features animated sections, project highlights powered by JSON data, and a clean, responsive UI designed for fast browsing and simple customization.
## live link : https://sami.makezaa.com
## live link alternative : https://sami-portfolio-n-ext-js.vercel.app
## Features

- Animated sections with smooth transitions
- Fullpage navigation for Home, About, Projects, Contact
- Projects loaded from `json/data.json` with thumbnails and galleries
- SEO metadata and Open Graph configuration
- External image support (e.g., `i.ibb.co.com`) for hosted screenshots
- Optional chat widget integration

## Tech Stack

- Next.js 15, React 19
- Tailwind CSS 4
- Framer Motion
- Fullpage.js (`@fullpage/react-fullpage`)
- Font Awesome
- Vercel Analytics

## Project Structure

- `app/layout.jsx` — Global metadata, layout, navbar, chat, analytics
- `app/(root)/page.jsx` — Home, About teaser, Projects teaser, Contact
- `app/about/page.jsx` — About page sections
- `app/about/components/education.jsx` — Education and Achievements
- `app/projects/page.jsx` — Projects listing and highlight
- `app/projects/components/ProjectCard.jsx` — Project card UI
- `app/projects/[slug]/page.jsx` — Project detail page
- `components/Navbar.jsx`, `components/Footer.jsx`, `components/Sidebar.jsx` — Navigation and footer
- `components/Chat.jsx` — Optional Intelliticks chat widget
- `json/data.json` — Project data source
- `next.config.js` — Image domains and headers

## Getting Started

Prerequisites:
- Node.js 18+
- npm or pnpm

Install and run:

```bash
# using npm
npm install
npm run dev

# or using pnpm
pnpm install
pnpm dev
```

Build and start:

```bash
npm run build
npm run start
```

Lint:

```bash
npm run lint
```

## Configuration

- Environment variables (optional Spotify widget): copy `.env.example` to `.env.local` and fill:

```
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=
NEXT_PUBLIC_SPOTIFY_CLIENT_SECRET=
NEXT_PUBLIC_SPOTIFY_REFRESH_TOKEN=
```

- Chat widget: replace client script or disable it in `components/Chat.jsx`.
- Images: external screenshots from `i.ibb.co.com` or `i.ibb.co` are allowed via `next.config.js`.

## Data: Projects

Projects are defined in `json/data.json`. Each project uses:

```json
{
  "show": true,
  "title": "Project Name",
  "desc": ["Short description", "More details"],
  "year": "2025",
  "preview": "https://example.com",
  "code": "https://github.com/...",
  "thumbnail": "https://.../thumb.png",
  "images": ["https://.../1.png", "https://.../2.png"],
  "tech": ["React", "Tailwind CSS"],
  "slug": "project-slug",
  "category": [1]
}
```

Categories:
- `1`: Web Development
- `2`: AI & Machine Learning
- `9`: Other

The highlight on the Projects page is controlled by the `styledecor` project (if present) or the first visible project.

## Customization

- Branding and SEO: `app/layout.jsx:11` (title, description, openGraph)
- Contact links: `app/(root)/page.jsx:336–399`
- About content: `app/about/components/about/about.jsx:110–141`, `app/about/components/education.jsx`
- Projects highlight: `app/projects/page.jsx:30–32, 101–201`

## License

GPL-3.0. See the `LICENSE` file for details.

Copyright (C) 2025 Abdullah Al Sami
