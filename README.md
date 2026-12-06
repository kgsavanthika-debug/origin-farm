# Origin.farm — Where Love Grows

React + Tailwind frontend with a FastAPI enquiry backend.

Palette: #2f3e28 · #c9ae7d · #faf5e9 · #d6b98a · #3e4a34
Fonts: Cormorant Garamond (headings), Inter (body)

## Frontend
    cd frontend
    npm install --legacy-peer-deps
    npm start          # http://localhost:3000
    npm run build      # production build in frontend/build

Set `REACT_APP_BACKEND_URL` and `REACT_APP_GA_MEASUREMENT_ID` in `frontend/.env`.
The static pages work without the backend; only the enquiry form needs it.

## Backend (enquiry form)
    cd backend
    pip install -r requirements.txt
    cp .env.example .env     # fill in MongoDB + email key
    uvicorn server:app --port 8001

Endpoints: `GET /api/health`, `POST /api/enquiries` (saved to MongoDB, emailed to OWNER_EMAIL).

## Notes
- Story.js and Privacy.js were written fresh (their source was not in the design document); edit freely.
- Photos load from Unsplash/Pexels URLs in `src/data/site.js` and `src/data/products.js` — swap in your own farm photos there.
- `docs/reference-screenshots` holds the reference screenshots from the design document.
