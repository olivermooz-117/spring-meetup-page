# Spring Meetup Page

A clean one-page website for the Spring Meetup event, with a React frontend and an Express backend.

## Live Site
(Once you publish it, put the Vercel or GitHub Pages link here)

## Features
- Responsive design
- Modern green theme
- Smooth scroll navigation
- Ticket / registration form backed by an API

## How to run locally

```bash
# install all dependencies
npm install

# run frontend + backend together
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` to the backend on `http://localhost:5000`.

To run only one service:

```bash
npm run frontend
npm run backend
```

To build the frontend for production:

```bash
npm run build
```
