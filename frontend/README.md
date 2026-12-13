# NARAKARSA frontend

The Next.js app includes `/login` and `/register` pages connected to the backend authentication API.

## Getting Started

Start the backend from `backend/` first. Configure `DATABASE_URL` and `JWT_SECRET`
in `backend/.env`, then apply the Prisma migration with `npm run db:migrate`
before starting the API with `npm run dev`. Keep `.env` private.

From `frontend/`, install dependencies and start the frontend:

```bash
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login) to sign in or
[http://localhost:3000/register](http://localhost:3000/register) to create a test account.
The authentication pages use same-origin Next.js API routes, which proxy
requests to `http://localhost:4000` by default. To use a different backend URL,
set `NARAKARSA_API_URL` in the frontend environment before starting Next.js.

After login, the JWT is stored in a one-hour, `HttpOnly`, `SameSite=Lax` cookie
and the app redirects to `/`. The browser never receives the JWT in JavaScript.
The backend's `GET /api/auth/me` endpoint validates the session when the app
loads. The profile page's Keluar action clears the cookie.

Registration creates the account but does not log the user in automatically;
continue to the login page after registering.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
