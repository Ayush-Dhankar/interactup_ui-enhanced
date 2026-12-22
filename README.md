# InteractUp Phase 4

This is the approved phase-4-visuals working tree, including local changes through the dialog and favicon fixes. The Git base is 6dcb43023c10b1310361104c3db852153c749550. Git history, dependencies and generated builds are excluded.

## Run locally

1. Install Node.js 24 LTS with npm. Verify the installation with `node --version` and `npm --version`. The packaging environment used Node 24.22.3 and npm 11.19.1.
2. Extract the entire ZIP. Open a terminal in the extracted folder containing this README, package.json, client and server.
3. Run these commands from that folder. The first command installs the locked frontend dependencies and requires internet access.

```sh
npm --prefix client ci
npm run dev:client
```

Open http://localhost:5173/ or the Local URL printed by Vite if that port is taken. Keep the terminal open. Press Ctrl+C to stop the server. Use the local URL instead of opening index.html directly.

## Production build and local preview

After the install above, run these commands from the same folder.

```sh
npm run build:client
npm run preview:client
```

The build creates client/dist/. Open http://localhost:4173/ or the address Vite prints. Stop with Ctrl+C. The preview command only serves the built files locally.

For static hosting, serve the contents of client/dist/ at the site root over HTTPS. Keep all assets and the Earth credits. Serve index.html for direct visits to /booth and /immersion.html. Main views use hash links such as /#gallery.

## Scope and external resources

The frontend uses local preview data. Team Login simulates sign-in. No API keys, environment variables, database or server are required to run the frontend. All local photos, WebP thumbnails, Earth textures and the favicon are included. The four gallery videos stream from interactup.in. Fonts, external links and some speech recognition services require network access. Speak Booth needs microphone permission and localhost or HTTPS. Speech recognition depends on the browser.

## Optional server

To run the included Express API separately, open a second terminal in the folder containing this README and run:

```sh
npm --prefix server ci
npm --prefix server start
```

Check http://localhost:5001/api/health. Leave MONGO_URI unset to use the read-only seed data. server/.env.example contains only local example settings. The server can seed an empty MongoDB collection if configured, so use a dedicated local database only. Running it does not enable live authentication.
