# Tender Management Dashboard

## Preview locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Open the URL printed by Vite (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Login demo users

- `master@example.com` / `master123`
- `proposalhead@example.com` / `ph123`
- `svp-ges@example.com` / `svp123`
- `svp-gds@example.com` / `svp123`
- `admin@example.com` / `admin123`
- `user@example.com` / `user123`

## Why PR creation failed with "Binary files are not supported"

Some code-hosting/automation flows reject binary file uploads in generated patches. This repo now uses a text-based SVG for the AED symbol (`src/assets/aed-symbol.svg`) instead of a binary PNG, so patch-based PR tools can include it safely.
