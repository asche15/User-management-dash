# User Management Dashboard

User Management Dashboard is a React + Vite admin interface for viewing and managing users from a local JSON API.

## Features

- User list with search, role filter, and status filter.
- Add user flow with top off-canvas form.
- Profile menu in the header with working navigation.
- Profile page populated from actual `db.json` data (through `json-server`).
- Responsive sidebar + route-based navigation.

## Tech Stack

- React 19
- Vite
- React Router
- Axios
- Tailwind CSS
- json-server

## Project Structure

```text
src/
	components/
	hooks/
	pages/
	Routes/
db.json
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the JSON API (separate terminal):

```bash
npx json-server db.json --port 3000
```

3. Start the React app:

```bash
npm run dev
```

4. Open the app in your browser using the URL shown by Vite (usually `http://localhost:5173`).

## Data Source

- API base URL: `http://localhost:3000`
- Users endpoint: `http://localhost:3000/data`
- Backing data file: `db.json`

The app reads live data from `db.json` via `json-server`, so changes made through the UI (for example adding or deleting users) are reflected in the local API data.

## Profile Navigation

- Click the profile control in the header to open the dropdown.
- `View profile` now routes to `/profile`.
- `Account settings` routes to `/setting`.
- `Help center` routes to `/help`.

## Available Scripts

- `npm run dev` - start Vite development server.
- `npm run build` - create production build.
- `npm run preview` - preview production build.
- `npm run lint` - run ESLint.

## Notes

- Make sure `json-server` is running before using pages that fetch user data.
- If the API is down, user-facing views will show loading/error states.
