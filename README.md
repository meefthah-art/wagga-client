# Wagga Client

Next.js (App Router) client for **Wagga**, a Chittagong Hill Tracts tourism site and developer portfolio project.

## Important features
- 9 destination cards, details page with photo gallery and lightbox
- Search, district filter and price sort
- Better Auth: email + password (email verification), Google, GitHub, account linking
- Roles: traveller and admin, server-side route protection and blocked users
- Booking form with live total price, Stripe Checkout (test mode), success and cancel pages
- Traveller dashboard and Admin dashboard (destinations with ImgBB upload, bookings, users, transactions)
- About, Contact (saved to database), Travel Tips and Developer Portfolio pages

## Technology stack
Next.js, JavaScript, Tailwind CSS, DaisyUI, Better Auth, MongoDB, Nodemailer, ImgBB, react-hot-toast.

## Install and run locally
```bash
npm install
cp .env.example .env   # fill in the values
npm run dev
```
Start the server repo first (`npm run seed` once). Make an admin with `npm run make-admin -- email` in the server repo.

## Environment variables (names only)
API_URL, INTERNAL_SECRET, BETTER_AUTH_SECRET, BETTER_AUTH_URL, MONGODB_URI, DB_NAME, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, IMGBB_API_KEY, EMAIL_USER, EMAIL_PASS

`INTERNAL_SECRET`, `MONGODB_URI` and `DB_NAME` must be the same values as on the server.

## OAuth and email setup
- Google callback: `<BETTER_AUTH_URL>/api/auth/callback/google`
- GitHub callback: `<BETTER_AUTH_URL>/api/auth/callback/github`
- EMAIL_PASS is a Gmail App Password (2-step verification must be on).

## How the API is called
The browser calls `/api/proxy/...` (same site). That route reads the Better Auth session, asks the Express server for a short JWT,
and forwards the request with the JWT in the `wagga_token` cookie. No CORS problems between Vercel and Render.

## Deploy (Vercel)
Set every variable above, set the function region to Singapore (sin1), then deploy. Set `BETTER_AUTH_URL` to the live link.

## Links
- Live site: (add)
- Client repo: (add)
- Server repo: (add)
