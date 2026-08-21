# Digvijay Singh Chauhan — Portfolio

A single-page data science portfolio built with React, Vite, Tailwind CSS, and lucide-react.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy (Vercel — recommended, free)

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com, sign in with GitHub.
3. Click **Add New → Project**, select the repo.
4. Framework preset: **Vite** (auto-detected). Leave build command (`npm run build`) and output directory (`dist`) as default.
5. Click **Deploy**. You'll get a live URL like `digvijay-portfolio.vercel.app` in about a minute.

## Deploy (Netlify — also free)

1. Push this folder to a GitHub repo.
2. Go to https://app.netlify.com, sign in with GitHub.
3. **Add new site → Import an existing project**, pick the repo.
4. Build command: `npm run build`, Publish directory: `dist`.
5. Deploy.
