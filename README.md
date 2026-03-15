# Wonga Front End

The app uses the gateway API only and implements three flows:

- register
- login
- view the authenticated profile

## Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optional: create `.env.local` from `.env.example`.

3. Start the UI:

   ```bash
   npm run dev
   ```

4. Start the backend separately from `Wonga-Platform` or use this repo's `docker-compose.yml`.

Default local API target:

- `http://localhost:5006`

## Docker

Run the full UI + backend stack from this repo:

```bash
docker compose up --build
```

Endpoints:

- UI: `http://localhost:3000`
- Gateway API via frontend proxy: `http://localhost:3000/api`
- Scalar via frontend proxy: `http://localhost:3000/scalar`

The frontend compose stack keeps the gateway internal to Docker, so it can run alongside
`Wonga-Platform` without competing for host port `8080`.

## Frontend Structure

- `src/app` application shell and auth provider
- `src/features/auth` register and login flows
- `src/features/profile` authenticated profile view
- `src/shared` API client, reusable UI, and styles

## Backend Dependency

`docker-compose.yml` in this repo builds the API services from the sibling repository:

- `../Wonga-Platform`

That keeps the frontend repo separate while still allowing one-command local startup.
