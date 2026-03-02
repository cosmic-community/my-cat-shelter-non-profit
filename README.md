# My Cat Shelter Non-Profit

![My Cat Shelter Non-Profit](https://images.unsplash.com/photo-1574158622682-e40e69881006?w=1200&h=300&fit=crop&auto=format,compress)

A beautiful, modern nonprofit website for **My Cat Shelter Non-Profit** built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). This full-featured application dynamically renders all content from Cosmic CMS — including the shelter's mission, programs, events, impact stories, and team members — with a warm, inviting design that inspires visitors to get involved.

## Features

- 🏠 **Dynamic Homepage** — Hero section with mission, featured programs, events & stories
- 🐱 **Programs Page** — Browse all shelter programs with status badges and categories
- 📅 **Events Page** — Upcoming events with dates, locations, and registration links
- 💛 **Impact Stories** — Heartwarming rescue tales with quotes and related programs
- 👥 **Team Page** — Staff profiles with headshots, roles, bios, and contact info
- 🎨 **Modern Design** — Warm color palette, smooth animations, and responsive layouts
- ⚡ **Server-Side Rendering** — Lightning-fast load times and excellent SEO
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- 🔗 **Cosmic CMS Integration** — All content managed through Cosmic dashboard

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=69a5d5bed7257d193dd76b64&clone_repository=69a5d731d7257d193dd76b97)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a nonprofit website with mission statement, programs, events, impact stories, and a team section."

### Code Generation Prompt

> "Build a Next.js application for a company website called 'My Cat Shelter Non-Profit'. The content is managed in Cosmic CMS with the following object types: site-settings, programs, events, impact-stories, team-members. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [React 19](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Tailwind CSS 3](https://tailwindcss.com/) — Utility-first CSS
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with the content models set up

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd my-cat-shelter-nonprofit
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
Create a `.env.local` file with your Cosmic credentials:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Start the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

### Fetching all programs
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: programs } = await cosmic.objects
  .find({ type: 'programs' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a single event by slug
```typescript
const { object: event } = await cosmic.objects
  .findOne({ type: 'events', slug: 'adoption-day' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching site settings
```typescript
const { object: settings } = await cosmic.objects
  .findOne({ type: 'site-settings', slug: 'site-settings' })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses the following Cosmic object types:

| Object Type | Slug | Description |
|---|---|---|
| Site Settings | `site-settings` | Organization info, mission, logo, contact |
| Programs | `programs` | Shelter programs with status and categories |
| Events | `events` | Upcoming events with dates and locations |
| Impact Stories | `impact-stories` | Rescue stories with quotes and images |
| Team Members | `team-members` | Staff profiles with roles and bios |

All content is fetched server-side using the Cosmic SDK and rendered with Next.js Server Components for optimal performance and SEO.

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add environment variables (COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY)
4. Deploy!

### Netlify
1. Push your code to GitHub
2. Import the repository on [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables
5. Deploy!
<!-- README_END -->