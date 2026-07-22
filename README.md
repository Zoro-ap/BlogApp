<div align="center">

# 🖊️ ThoughtCanvas

### A Modern Portfolio Publishing Platform

*Built with Node.js · Express.js · EJS · Vanilla CSS*

</div>

---

## ✨ Overview

**ThoughtCanvas** is a full-stack blog application designed as a portfolio showcase, demonstrating modern web development best practices. It features a glassmorphic dark-first UI with a dual light/dark theme system, interactive post management, real-time search and category filtering, async post appreciation, and a sleek compose modal — all without a front-end framework.

> **Tech Stack:** Node.js (ESM) · Express 5 · EJS Templating · Vanilla CSS · Vanilla JS

---

## 🖼️ Features

| Feature | Description |
|:---|:---|
| 🌒 **Dark / Light Theme** | Toggle between obsidian dark and clean light mode, persisted via `localStorage` |
| 🔍 **Live Search** | Real-time client-side filtering of posts by title or body content |
| 🏷️ **Category Chips** | Filter stories by topic tag: All, Design, Tech, AI, General |
| ✍️ **Compose Modal** | Write and publish new stories without navigating away from the feed |
| 💜 **Async Appreciation** | Like posts via AJAX fetch with heart-bounce animation, no page reload |
| 📖 **Reading View** | Full-page immersive reading experience per story |
| 🎨 **Glassmorphism UI** | Frosted glass cards, ambient glow orbs, gradient cover banners |
| 📊 **Hero Stats** | Live metrics panel: total posts, total appreciation, topic categories |
| 🕐 **Reading Time** | Automatically estimated reading time per post |
| 📱 **Responsive** | Mobile-first responsive layout for all viewports |
| 🟢 **Staggered Animations** | Cards fade-in on load with staggered delays |

---

## 📁 Project Structure

```
BlogApp/
├── index.js                  # Express app — routes, data model, server
├── package.json              # Project manifest & npm scripts
├── .gitignore                # Git ignore rules
│
├── public/
│   ├── styles/
│   │   └── main.css          # Full glassmorphic design system (CSS variables, themes, animations)
│   └── js/
│       └── app.js            # Client-side: search, filters, modal, like button, theme toggle
│
└── views/
    ├── index.ejs             # Home feed — hero, filter toolbar, post grid, compose modal
    ├── post.ejs              # Single post full reading view
    ├── edit.ejs              # Post editor view
    └── partials/
        ├── header.ejs        # Navbar, fonts, icons, SEO meta tags
        └── footer.ejs        # Footer with branding & app.js script reference
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v8 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/thoughtcanvas.git
cd thoughtcanvas

# 2. Install dependencies
npm install

# 3. Start the development server (with auto-restart on file changes)
npm run dev

# Or start in production mode
npm start
```

Open your browser and navigate to **http://localhost:3000**

---

## 📜 npm Scripts

| Script | Command | Description |
|:---|:---|:---|
| `npm start` | `node index.js` | Start the production server |
| `npm run dev` | `nodemon index.js` | Start with hot-reload for development |

---

## 🌐 API Routes

| Method | Route | Description |
|:---|:---|:---|
| `GET` | `/` | Home feed — renders all posts |
| `GET` | `/posts/:id` | Single post reading view |
| `GET` | `/posts/:id/edit` | Edit post form |
| `POST` | `/posts` | Create a new post |
| `POST` | `/posts/:id` | Update an existing post |
| `POST` | `/posts/:id/delete` | Delete a post |
| `POST` | `/posts/:id/like` | Increment likes (JSON or redirect) |

> **Note:** The like endpoint auto-detects the request format. If the `Accept` header includes `application/json`, it returns `{ success: true, likes: N }`. Otherwise it redirects back (form fallback).

---

## 📦 Data Model

Each post in the in-memory store follows this schema:

```js
{
  id: "1721580000001",           // Unique timestamp-based ID
  title: "Story Title",          // Post title
  category: "Tech",              // Design | Tech | AI | General
  author: "Arihanth",            // Author display name
  summary: "Short excerpt...",   // Auto-generated from first 25 words
  content: "Full body text...",  // Full post content
  readTime: "3 min read",        // Auto-calculated at ~180 wpm
  createdAt: "Jul 21, 2026",     // Formatted publication date
  likes: 0,                      // Appreciation counter
  coverGradient: "linear-gradient(135deg, ...)"  // Random from 5-palette
}
```

> ⚠️ **Important:** Data is stored in-memory only. All posts reset when the server restarts. For persistence, integrate a database like MongoDB or SQLite.

---

## 🎨 Design System

The CSS design system is built entirely with custom properties (CSS variables):

```css
/* Example tokens */
--bg-base:          #0b0f19;         /* Page background */
--bg-glass-card:    rgba(255,255,255,0.03);  /* Card glass background */
--accent-primary:   #6366f1;         /* Electric violet accent */
--accent-secondary: #06b6d4;         /* Cyan accent */
--gradient-hero:    linear-gradient(135deg, #6366f1, #a855f7, #06b6d4);
--font-main:        'Plus Jakarta Sans', 'Inter', sans-serif;
```

All tokens automatically switch between dark/light themes via the `[data-theme="light"]` attribute on `<html>`.

---

## 🔧 Potential Enhancements

- **Persistent storage** — Integrate MongoDB, PostgreSQL, or SQLite
- **Authentication** — User accounts and protected authoring with Passport.js
- **Markdown support** — Render post content as rich Markdown
- **Image uploads** — Cover photo upload with Multer
- **Pagination** — Paginate or infinite-scroll the post feed
- **Tags system** — Multi-tag posts for granular filtering

---

## 📄 License

This project is open source and available under the [ISC License](LICENSE).

---

<div align="center">

Designed & built with ❤️ by **Arihanth** · [ThoughtCanvas](http://localhost:3000)

</div>