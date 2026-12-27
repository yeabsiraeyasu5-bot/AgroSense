# AgroSense – Intelligent Crop Recommendation System

**Smarter Insights. Better Crop Decisions.**

An educational agricultural technology web application built with React, TypeScript, Vite, and Tailwind CSS. It collects seven soil and climate measurements, sends them to an existing **Python Flask REST API** (backed by a trained **Random Forest** model), and enriches the top three ranked crop categories with descriptions, growing requirements, tips, and images stored in **Supabase**.

> **Important:** No predictions are simulated or hardcoded, and no fake crop descriptions are bundled. Configure the `VITE_*` environment variables below to connect your live Flask API and Supabase project.

---

## Project Structure

```text
src/
  assets/images/     Bundled editorial agricultural artwork and fallback imagery
  components/        UI sections (Navbar, HeroSection, RecommendationForm, ResultsSection, CropImage, HowItWorksSection, AboutSection, Footer)
  config/            Environment variable reader (env.ts) and field/asset metadata (constants.ts)
  i18n/              Strongly typed translations: English (en.ts), Amharic (am.ts), Afaan Oromo (om.ts)
  services/          External integrations: Flask POST /predict client (api.ts) and Supabase query/storage helper (supabase.ts)
  types/             Shared TypeScript contracts (crop.ts)
  App.tsx            Top-level state, validation, section navigation, and request orchestration
  index.css          Tailwind v4 theme palette and typography tokens
```

---

## Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file from the template (never commit `.env` or `.env.local`):

   ```bash
   cp .env.example .env.local
   ```

3. Fill in your service configuration in `.env.local`:

   ```env
   VITE_API_URL="https://your-flask-api.example.com"
   VITE_SUPABASE_URL="https://your-project.supabase.co"
   VITE_SUPABASE_ANON_KEY="your-public-anon-key"
   VITE_SUPABASE_STORAGE_BUCKET="crop-images"
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Run TypeScript checks and build for production:

   ```bash
   npm run lint
   npm run build
   ```

---

## Environment-Variable Security Rules

- Only variables prefixed with `VITE_` are exposed to browser code by Vite.
- **Never** put a Supabase `service_role` key, database password, Flask secret key, or any private API key in `.env.local`, `.env`, or Vercel `VITE_*` settings.
- Only use the **public anon / publishable** Supabase key in the frontend, paired with **Row Level Security (RLS)** read-only policies on `crop_information`.
- `.gitignore` excludes `.env`, `.env.local`, `.env.*`, `*.local`, and `.vercel/`. Only `.env.example` (with blank values) should be committed to Git.

---

## Connecting the Existing Flask API

The frontend sends a `POST` request to `${VITE_API_URL}/predict` with `Content-Type: application/json`:

```json
{
  "N": 90,
  "P": 42,
  "K": 43,
  "temperature": 20.88,
  "humidity": 82.0,
  "ph": 6.5,
  "rainfall": 202.9
}
```

Expected JSON response:

```json
{
  "status": "success",
  "recommendations": [
    { "crop": "rice", "probability": 95.0 },
    { "crop": "jute", "probability": 5.0 },
    { "crop": "pomegranate", "probability": 0.0 }
  ]
}
```

### Checklist for Flask

- Enable **CORS** (e.g. with `flask-cors`) allowing your local dev origin and your production Vercel domain.
- Ensure `N`, `P`, and `K` units expected by the trained model are documented for users.
- Return exact crop category labels matching the `crop_name` column in Supabase.

---

## Connecting Supabase

### 1. Create the `crop_information` table

```sql
create table public.crop_information (
  id bigint generated always as identity primary key,
  crop_name text not null unique,
  display_name text,
  description text,
  ph_range text,
  temperature_range text,
  water_requirements text,
  soil_information text,
  growing_tips text,
  image_path text,
  created_at timestamptz not null default now()
);
```

### 2. Enable Row Level Security (Read-Only Public Access)

```sql
alter table public.crop_information enable row level security;

create policy "Allow public read access to crop information"
  on public.crop_information
  for select
  to anon, authenticated
  using (true);
```

### 3. Configure Supabase Storage for Crop Images

1. Create a **public** Storage bucket named `crop-images` (or set `VITE_SUPABASE_STORAGE_BUCKET` to match your bucket name).
2. Upload crop photos and store either the relative object path inside the bucket (e.g. `rice.jpg` or `crops/rice.jpg`) or a full `https://` URL in `image_path`.
3. If a crop record or image is missing or fails to load, the UI falls back cleanly to a local botanical image without showing broken image icons.

---

## GitHub Upload Checklist

Before running `git push` for the first time:

1. Confirm `.env`, `.env.local`, and any real credentials do **not** appear in `git status`:

   ```bash
   git status
   ```

2. Confirm only `.env.example` (blank values) is tracked.
3. Commit and push to your GitHub repository:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: AgroSense frontend"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

---

## Deploying to Vercel

1. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
2. Import your GitHub repository.
3. Verify the build settings (auto-detected for Vite):
   - **Framework Preset:** Vite
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Open **Project Settings → Environment Variables** and add for **Production** (and Preview if desired):
   - `VITE_API_URL` — your deployed Flask API base URL (HTTPS, no trailing slash)
   - `VITE_SUPABASE_URL` — your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` — your Supabase public anon/publishable key only
   - `VITE_SUPABASE_STORAGE_BUCKET` — your public Storage bucket name (defaults to `crop-images`)
5. Trigger a **Redeploy** whenever you add or change `VITE_*` variables, since Vite embeds them into the static bundle at build time.
6. Update your Flask API's **CORS allowlist** with your live Vercel domain (e.g. `https://your-app.vercel.app`).

---

## Adding More Languages

Translation files live in `src/i18n/` and conform to `TranslationSchema` in `src/i18n/types.ts`:

1. Add a new file (e.g. `src/i18n/fr.ts`) implementing `TranslationSchema`.
2. Add the code to `LanguageCode` in `src/types/crop.ts`.
3. Register it in `src/i18n/index.ts`.

---

## Disclaimer

This application is an educational machine-learning project. Displayed **Model Scores** indicate how the Random Forest model ranked crop categories relative to its training dataset—they are not guaranteed probabilities of real-world agricultural success.
