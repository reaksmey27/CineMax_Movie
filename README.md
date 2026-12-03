# CineMax

CineMax is a responsive movie discovery app built with React, Vite, and TMDB. Browse films, find something to watch, and keep favorites and a personal watchlist in one place.

**Website:** [cinemax-movie.site](https://cinemax-movie.site/)

## Features

- Browse trending, upcoming, top-rated, now-playing, and genre collections.
- Search movies, explore suggestions, and filter by genre, year, rating, and sort order.
- View movie details, cast, related films, trailers, and available video players.
- Save favorites, organize a watchlist, and track watch history with a CineMax account.
- Sign in with email and password or Google using Firebase Authentication.
- Use the interface in 12 languages, with light and dark themes.
- Support the project through the donation card.

## Tech stack

- React 19 and React Router 7
- Vite 7 and Tailwind CSS 4
- Firebase Authentication and Cloud Firestore
- TMDB for movie data and artwork
- Custom internationalization, Heroicons, and React Icons

## Run locally

### Requirements

- Node.js 22.12 or newer
- npm
- A TMDB credential
- A Firebase web app for sign-in and cloud-synced collections

### Install and configure

```sh
git clone https://github.com/reaksmey27/CineMax_Movie.git
cd CineMax_Movie
npm ci
cp .env.example .env
```

Add your TMDB and Firebase web-app values to `.env`:

| Variable                            | Required        | Description                                                      |
| ----------------------------------- | --------------- | ---------------------------------------------------------------- |
| `VITE_TMDB_API_KEY`                 | One TMDB option | TMDB API key                                                     |
| `VITE_TMDB_READ_ACCESS_TOKEN`       | Alternative     | TMDB read-access token; takes precedence if both are set         |
| `VITE_FIREBASE_API_KEY`             | Yes             | Firebase web API key                                             |
| `VITE_FIREBASE_AUTH_DOMAIN`         | Yes             | Firebase authentication domain                                   |
| `VITE_FIREBASE_PROJECT_ID`          | Yes             | Firebase project ID                                              |
| `VITE_FIREBASE_STORAGE_BUCKET`      | Yes             | Firebase storage bucket                                          |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Yes             | Firebase messaging sender ID                                     |
| `VITE_FIREBASE_APP_ID`              | Yes             | Firebase web app ID                                              |
| `VITE_FIREBASE_MEASUREMENT_ID`      | No              | Optional measurement ID; Analytics is not initialized by the app |
| `VITE_FIREBASE_APP_CHECK_SITE_KEY`  | No              | reCAPTCHA v3 site key for Firebase App Check                     |

Get TMDB credentials from [TMDB account settings](https://www.themoviedb.org/settings/api). Copy the Firebase values from **Firebase Console → Project settings → Your apps**. These `VITE_*` values are public browser configuration; never put service-account keys or other server secrets in them. `.env` is ignored by Git. Restart Vite after changing environment values.

### Configure Firebase

1. Enable **Email/Password** and **Google** under Firebase Authentication sign-in providers.
2. Add `localhost` and your production hostname to Authentication's authorized domains.
3. Create a Cloud Firestore database.
4. Review and deploy [`firestore.rules`](firestore.rules) to your Firebase project:

   ```sh
   firebase deploy --only firestore:rules --project YOUR_PROJECT_ID
   ```

The app expects Firestore rules to limit each user's saved data to that user's account. The repository does not deploy rules automatically. App Check is optional; configure the reCAPTCHA site key and allowed domains in Firebase before enabling enforcement.

### Start the development server

```sh
npm run dev
```

Open the local address printed by Vite. Movie browsing requires TMDB access. Sign-in and cloud-synced collections require Firebase configuration.

## Useful commands

| Command                | Purpose                               |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Start the Vite development server     |
| `npm run build`        | Create a production build in `dist/`  |
| `npm run preview`      | Preview the production build locally  |
| `npm run lint`         | Run ESLint                            |
| `npm run format:check` | Check formatting with Prettier        |
| `npm test`             | Run Node and Firestore Emulator tests |
| `npm run test:ui`      | Run Playwright browser tests          |

Firestore Emulator tests require Java. UI tests use Playwright; install Chromium with `npx playwright install chromium` before running them.

## Deployment

The project is configured for Vercel. Use the following build settings:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** set the required `VITE_*` values in the Vercel project

`vercel.json` contains redirects, rewrites, and cache headers. The build generates route-specific SEO HTML in `dist/seo/`. Add the production hostname to Firebase Authentication's authorized domains. Canonical metadata, `robots.txt`, and `sitemap.xml` use the site URL configured in [`routeMeta.js`](src/config/routeMeta.js); update it when changing domains.

## Routes

| Route                            | Description                             |
| -------------------------------- | --------------------------------------- |
| `/`                              | Home and movie collections              |
| `/movies`                        | Search and filtered discovery           |
| `/movies?collection=top-rated`   | Top-rated movies                        |
| `/movies?collection=now-playing` | Now-playing movies                      |
| `/genre/:slug`                   | Genre listings, such as `/genre/action` |
| `/trending`                      | Trending movies                         |
| `/upcoming`                      | Upcoming releases                       |
| `/movie/:id`                     | Movie details and playback              |
| `/favorites`                     | Saved favorites                         |
| `/watchlist`                     | Personal watchlist                      |
| `/history`                       | Watch history                           |
| `/notifications`                 | Notifications                           |
| `/profile`                       | Account profile and collections         |
| `/login`, `/signup`              | Authentication                          |
| `/privacy`, `/terms`             | Legal pages                             |

The Movies page supports `q`, `genre`, `year`, `rating`, `sort`, and `page` query parameters.

## Project structure

```text
src/
  assets/       Images and flags
  components/   Shared UI, layout, and controls
  config/       Routes, metadata, and app configuration
  context/      Shared application and account state
  firebase/     Firebase setup and data operations
  hooks/        Shared feature hooks
  i18n/         Language registry and translations
  pages/        Route pages and page-specific components
  services/     TMDB requests, caching, and formatting
  utils/        Shared helpers
public/         Static assets, robots.txt, and sitemap.xml
tests/          Node and emulator tests
e2e/            Playwright browser tests
```

## SEO

Route titles, descriptions, canonical URLs, Open Graph metadata, and structured data are defined in [`src/config/routeMeta.js`](src/config/routeMeta.js). The Vite SEO build plugin creates static metadata files and crawler files. Public discovery pages are indexable; account and filtered search pages are marked `noindex`.

After deploying a domain change, verify the canonical URLs and sitemap, then submit `https://YOUR_DOMAIN/sitemap.xml` in Google Search Console. Indexing and ranking depend on search engines and are not guaranteed by metadata alone.
