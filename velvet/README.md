# Velvet & Vine: login page

Vite + React + TypeScript. This build contains the login screen only.

## Run it

```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
```

In Visual Studio: File > Open > Folder, pick this folder, and run the commands above in the terminal.

## Demo accounts

Pick a role on the login screen and the details fill in. Password for all three: `velvet2026`

| Role | Username | Email |
|---|---|---|
| Admin | admin | admin@velvetandvine.demo |
| Executive | executive | executive@velvetandvine.demo |
| Staff | staff | staff@velvetandvine.demo |

Signing in with the wrong role selected shows an error. The Microsoft and Google buttons only sign in as the selected demo role. Real single sign-in comes later.

## Where things are

- `src/pages/Login.tsx`: the page
- `src/styles/login.css`: its styling
- `src/components/Foliage.tsx`: the paper-cut art and blurred leaves (generated SVG)
- `src/data/users.ts`: demo users and role names
- `src/styles/tokens.css`: brand colours and fonts

## Notes

- Demo sign-in runs in the browser only. When the C# API exists, sign-in and role checks move to the server.
- The wordmark is typeset in the brand fonts. Replace `src/components/Brand.tsx` with the official logo file when you have it.
- `public/web.config` makes page links work on IIS / Windows hosting (Afrihost Windows plans).
