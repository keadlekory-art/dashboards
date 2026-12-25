# Kory's Dashboards (hub)

A static landing page that lists every dashboard as a card. Live at https://dashboards.korykeadle.com/ (password gate). Includes the Grok dashboard under /grok-dashboard/ a browser start page under /start-page/ a weather dashboard under /weather/, and an encrypted expense page under /east-asian-massage/ (it has its own passcode; see the comment in that file before editing).

The buttons and library on the previous home page (/classic/) come from **dashboards.json**: `pads` (creative tools, keys 1-9), `files` (mail and files) and `dashboards` (library). The Grok, Claude and Gemini panels are in `classic/index.html`, and the last two have pages under /claude-dashboard/ and /gemini-dashboard/.

Personal links are saved in each browser and are never stored here, because this repository is public. Do not add bank or retirement links to it.
Adding a dashboard means adding one entry.

## Add a dashboard

Open `dashboards.json` and add an object to the `dashboards` array:

```json
{
  "name": "My New Dashboard",
  "description": "One or two sentences about what it shows.",
  "url": "https://example.com/my-dashboard",
  "category": "Dashboards",
  "bot": "Research Director",
  "icon": "📊",
  "updated": "2026-12-14",
  "access": "public"
}
```

| Field | Meaning |
|---|---|
| name | Card title |
| description | Short summary |
| url | Real link. Other sites open in a new tab |
| category | Group heading and filter chip. Use an existing one or invent a new one: new categories appear automatically |
| bot | Managing bot, shown as "Managed by ..." |
| icon | One emoji |
| updated | `YYYY-MM-DD`. Cards are sorted newest first within a category |
| access | Optional. `public` or `private` (shows a "Sign-in required" lock badge) |

To give a new category a description, add `{ "id": "My Category", "description": "..." }` to the `categories` array. That array also sets the display order.

## Publish

```bash
git add -A && git commit -m "Add <dashboard name>" && git push
```

GitHub Pages rebuilds in about a minute.

## Run locally

The page loads dashboards.json with fetch, so serve it over http:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Files

- `index.html`: the home page, one self-contained file (tasks, hours and quick links are saved in each browser)
- `classic/index.html`: the previous home page, with Notes, Personal links, Library and About Me. It uses the css, js and dashboards.json files below
- `css/style.css`: sampler front-panel theme (home, Claude and Gemini pages)
- `js/panel.js`: icons and waveforms
- `js/app.js`: renders cards, category chips and search (press `/` for Google search)
- `js/notes.js`: the Notes window. Drafts stay in the browser. Set `CLIENT_ID` to turn on direct saving to Google Drive
- `dashboards.json`: the data
