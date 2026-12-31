# DCMKCS UI

React, Vite, Tailwind CSS, Redux Toolkit and an auth context. Marathi and English. Needs Node.js 22 or newer.

## Run it

1. Start the DCMKCS server project first.
2. `npm install`
3. `npm run dev`
4. Open http://localhost:5173

If the server is on another address, copy `.env.example` to `.env` and change `API_URL`.
`npm run build` makes the `dist` folder. The server README explains where to put it.

## Change the look or the text

| What | Where |
|---|---|
| District name, address, map link, image paths | `src/config/office.js` |
| Images, each a separate file | `public/assets` |
| Colours and fonts | top of `src/styles/index.css` |
| English and Marathi text | `src/i18n/en.js`, `src/i18n/mr.js` |
| Sidebar menu | `src/config/nav.js` |

The background images have separate files for phone, tablet and desktop. The emblem was cut from a reference screenshot, so replace it with the original high-resolution file using the same name.

## Folders

| Folder | What is in it |
|---|---|
| `src/pages` | One folder for each screen |
| `src/components/viewer` | Agenda and MOM viewer with the AI summary beside it |
| `src/components/ui` | Card, Table, Badge, Button, Modal and other shared parts |
| `src/components/layout` | Sidebar, Navbar, Footer, notifications, meeting-day popup |
| `src/components/forms` | Form fields |
| `src/app` | Redux store and API calls |
| `src/lib/ai` | Reads the PDF and makes the summary |
| `src/context` | Login state, document viewer |
