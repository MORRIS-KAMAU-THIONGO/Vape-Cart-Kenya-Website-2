# Deployment notes

## Environment variables
- No required environment variables are needed for the current demo build.
- If the app is extended with a real backend later, set a `VITE_API_BASE_URL` variable for API calls.

## Production-ready settings
- Build the app with `npm run build`.
- Serve the generated `dist/` directory with a static host such as Netlify, Vercel, or GitHub Pages.
- Keep the demo auth flow limited to front-end persistence and avoid using it as a production authentication system.
