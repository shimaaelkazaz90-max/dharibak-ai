# ضَريبك AI — DHARIBAK AI

Next.js 14 / React 18 / TypeScript starter with Arabic-English interface and Google sign-in scaffold using Supabase Auth.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Configure Google sign-in
1. Create a Supabase project at https://supabase.com.
2. In Supabase Dashboard, open Authentication → Providers → Google and enable Google.
3. Create OAuth credentials in Google Cloud Console. Add the Google redirect URI shown by Supabase to the OAuth client's Authorized redirect URIs.
4. In Supabase Authentication → URL Configuration, set the Site URL to your deployed Vercel URL and add these Redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `https://YOUR-VERCEL-DOMAIN/auth/callback`
5. Copy the Supabase Project URL and anon/publishable key into `.env.local` using the names in `.env.example`.
6. Add the same two environment variables in Vercel → Project → Settings → Environment Variables, then redeploy.

The app includes a Google sign-in button and callback route. OAuth will not work until the external Supabase and Google configuration is completed. The public anon/publishable key is intended for client use; never expose a Supabase service-role key in frontend code.

## Notes
- The language switcher changes all current homepage and demo-assessment text between Arabic (RTL) and English (LTR), and remembers the choice in the browser.
- The demo assessment is still illustrative only. It is not connected to approved legal eligibility rules or a live legal source database.
- The government dashboard is illustrative and contains no real analytics.
- Sign-in currently establishes an authenticated session; protected account-specific data pages and database tables are a later integration step.
