# Reading Tracker

A single-page React application for tracking books across three reading states — Want to Read, Reading, and Finished.

## What this is

A personal reading tracker. Add books, mark their status, and see your bookshelf filtered by status. All data persists in the browser's Local Storage — no backend, no accounts, no API.

## Features

- **Bookshelf** (`/`) — all books in a responsive grid, filterable by status
- **Book detail** (`/book/:id`) — view a book, change its status, delete it
- **Add book** (`/add`) — form to add a new book with title, author, and status
- **Persistence** — books are stored in Local Storage; a refresh preserves everything
- **Five seed books** on first visit — The Hobbit, Sapiens, Atomic Habits, The Pragmatic Programmer, Clean Code

## Tech stack

- **React 19** (from Vite)
- **React Router DOM** — `BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`, `useNavigate`
- **Bootstrap 5.3.3** — grid, cards, badges, forms, utilities (via CDN)
- **Bootstrap Icons** — UI icons (via CDN)
- **Google Fonts** — Playfair Display (headings) + Inter (body)

**No backend, no API, no database.** Pure frontend — data lives in Local Storage.

## How to run

```bash
npm install
npm run dev