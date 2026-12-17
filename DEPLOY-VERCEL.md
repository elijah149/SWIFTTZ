# Kuweka SwiftTech Tz kwenye Vercel

Mradi tayari umeandaliwa kwa Vercel. `vite.config.ts` hujenga matokeo ya Vercel
(`.vercel/output`) yenyewe pale build inapofanyika ndani ya Vercel. `vercel.json`
huiambia Vercel itumie `npm install` na `npm run build`.

## 1. Weka msimbo GitHub

```bash
cd ~/Downloads/swift-tech-main
git init            # kama bado si git repo
git add .
git commit -m "SwiftTech Tz tayari kwa Vercel"
git branch -M main
git remote add origin https://github.com/<jina-lako>/swifttech-tz.git
git push -u origin main
```

`.env` haipandishwi GitHub (iko kwenye `.gitignore`). Hilo ni sahihi: funguo
zinawekwa Vercel peke yake.

## 2. Unda project kwenye Vercel

1. Nenda vercel.com → **Add New… → Project** → chagua repo yako.
2. **Framework Preset:** Other. Usibadilishe Build/Install commands (zinatoka `vercel.json`).
3. Fungua **Environment Variables** na uweke hizi kabla ya kubonyeza Deploy:

| Jina                            | Thamani                                                 |
| ------------------------------- | ------------------------------------------------------- |
| `VITE_SUPABASE_URL`             | `https://oqklzbcagldmcnzvfptc.supabase.co`              |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_...` (ile iliyo kwenye `.env`)          |
| `VITE_SUPABASE_PROJECT_ID`      | `oqklzbcagldmcnzvfptc`                                  |
| `SUPABASE_URL`                  | `https://oqklzbcagldmcnzvfptc.supabase.co`              |
| `SUPABASE_PUBLISHABLE_KEY`      | `sb_publishable_...`                                    |
| `SUPABASE_SERVICE_ROLE_KEY`     | `sb_secret_...` (**siri**: kwa ajili ya "Invite staff") |

Vigezo vya `VITE_` husomwa wakati wa build. Ukivibadilisha baadaye, fanya
**Redeploy** ili mabadiliko yaonekane.

4. Bonyeza **Deploy**.

## 3. Mwambie Supabase anwani mpya

Supabase Dashboard → **Authentication → URL Configuration**:

- **Site URL:** `https://<jina-la-project>.vercel.app` (au domain yako)
- **Redirect URLs:** ongeza `https://<jina-la-project>.vercel.app/**`
  (acha zile za `localhost:8080` kwa kazi ya ndani)

Bila hatua hii, viungo vya barua pepe (kuthibitisha akaunti, kubadilisha
nenosiri) vitarudisha watu kwenye `localhost`.

## 4. Kagua baada ya deploy

- Ukurasa wa mwanzo, Academy, Simulations vinafunguka.
- Ingia kama admin → Users and Roles → **Invite staff** inatengeneza akaunti.
- Fungua tovuti kwenye simu: menyu (☰) ipo upande wa kulia juu.

## Kujaribu build ya Vercel kwenye kompyuta yako (si lazima)

```bash
VERCEL=1 npm run build
ls .vercel/output       # lazima uone config.json, functions, static
```
