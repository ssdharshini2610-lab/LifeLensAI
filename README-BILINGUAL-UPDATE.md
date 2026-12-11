# LifeLens AI — bilingual update

This project keeps the existing React/Vite pages and Flask AI backend.

## Apply
1. Extract this ZIP.
2. Open the extracted `LifeLensAI` folder in VS Code.
3. Open a terminal in that folder and run `npm install` if dependencies are not present.
4. Keep your existing root `.env` file with your Gemini API key. This archive intentionally does not include `.env`.
5. Start Flask in terminal 1: `python src/backend/server.py`
6. Start Vite in terminal 2: `npm run dev`
7. Open the local URL shown by Vite.

Use the Language selector in the sidebar to switch English / தமிழ். The choice is saved in browser local storage. AI requests also receive the selected language.

## Important
- Do not upload `.env` or share your Gemini API key.
- `node_modules` is intentionally excluded; run `npm install` to restore packages.
- The archive does not include your secret environment files.
