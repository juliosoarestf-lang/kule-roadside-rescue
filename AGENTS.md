# AGENTS.md

## Structure

- Serve the social-preview JPEG as a static public file for external Vercel deployments, because Lovable asset-serving paths are not implemented by Vercel's SPA fallback.

- Keep the list of served neighborhoods and their zones in one shared module (`src/data/bairros.ts`) and have the home page, the hub page and the neighborhood template all read from it, so adding or renaming a neighborhood updates every place it appears at once.
- Every neighborhood page must keep a link back to the hub page and to its own zone's neighboring neighborhoods, and the home page must link into the neighborhood pages, so no page is a dead end for visitors or search engines.
