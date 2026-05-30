## Environment & Integration Rules
- Backend Storage: Supabase (Public bucket: "card-faces")
- URL: https://yowhigeaycnkvcqsuhxu.supabase.co
- Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlvd2hpZ2VheWNua3ZjcXN1aHh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwNjQzODgsImV4cCI6MjA5NTY0MDM4OH0.dknB8a8Pa4Zuw_GierA1ndca75bKBJT3XTGnr1ns2qM

## Architecture Constraints
- Keep all logic strictly client-side. No backend routes.
- Reuse existing Tailwind design tokens/components for UI consistency.

## Feature Flags
- Flag: `custom_colors_enabled` (tracked in Vercel Flags dashboard)
- Mechanism: build-time env var `VITE_CUSTOM_COLORS_ENABLED=true|false` — baked into the bundle at compile time, requires a redeploy to take effect
- Code entry point: `src/utils/flags.js` → `getCustomColorsEnabled()` — defaults to `false` if the var is absent
- Local toggle: edit `VITE_CUSTOM_COLORS_ENABLED` in `.env.local` and restart dev server
- Production toggle: update `VITE_CUSTOM_COLORS_ENABLED` in Vercel dashboard → Environment Variables, then redeploy
- The Flags dashboard and `VITE_CUSTOM_COLORS_ENABLED` are manually synced; the dashboard has no automatic link to the env var
- `FLAGS`, `FLAGS_SECRET`, `EDGE_CONFIG` are infrastructure vars managed by the Vercel CLI — do not edit by hand