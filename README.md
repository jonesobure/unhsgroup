# UNHS Site — Option C (Node on cPanel, API at /api)

This package contains:
- **public/**: static website (HTML/JS/CSS) served by Apache from `public_html`
- **server/**: Node/Express API mounted at `/api` via Passenger
- **.cpanel.yml**: deploys `public/` to `/home/USER/public_html` and `server/` to `/home/USER/nodeapp`

## Deploy on cPanel

1. **Git → cPanel**
   - cPanel → *Git™ Version Control* → *Create* → clone your repo.
   - Set up **Deployment** and keep this `.cpanel.yml` in the repo root.
   - Replace `USER` in `.cpanel.yml` with your cPanel username.

2. **Node App (Passenger)**
   - cPanel → *Setup Node.js App*:
     - **Application root**: `/home/USER/nodeapp`
     - **Application URL**: `/api`
     - **Application startup file**: `server.js`
     - **Node version**: 18+
   - Add environment variables (from `server/.env.example`).
   - Click **Create** / **Start App**. After deploys, click **Restart App**.

3. **Static site**
   - Files from `public/` are deployed to `/home/USER/public_html`.
   - Frontend calls the API at `/api` (see `public/assets/main.js`).

## Local development
```bash
cd server
npm install
npm start
# open http://localhost:3000 (APIs under /api/*)
```

## Configure forms
`public/assets/main.js` posts to `/api/contact`. If your API path is different, set `API_BASE`.

## Next steps
- Swap Tailwind CDN for a compiled CSS build when you’re ready.
- Consider rate limiting and validation for production forms.
