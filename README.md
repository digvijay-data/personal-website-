# Digvijay Singh Chauhan — Portfolio

Freelance data science portfolio: 26 end-to-end projects (business automation, AI agents & LLMOps, food-tech ML, NLP & LLM apps, fraud and churn models, dashboards), each with screenshots, key metrics and links. Built with React, Vite, Three.js (react-three-fiber), Tailwind CSS, Framer Motion and lucide-react.

![Portfolio hero](public/og.png)

## Editing content

All text lives in [`src/data.js`](src/data.js): profile, projects, services, experience and skills.

- **Add a live demo:** paste the Streamlit URL into a project's `demo` field. A "Live demo" button and a "Live" badge then appear automatically.
- **Screenshots:** each project has `public/projects/<slug>/cover.webp` (card image) and numbered gallery images listed in `images`.
- **Deep links:** `/#project/<slug>` opens a project directly, e.g. `/#project/food-waste-advisor`.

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
