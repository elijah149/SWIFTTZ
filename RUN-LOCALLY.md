# Kuendesha Swift Tech kwenye PC yako (Ubuntu) — bila akaunti ya Supabase

Supabase itaendeshwa **ndani ya PC yako** kupitia Docker (database, login,
kuhifadhi picha). Huhitaji akaunti ya supabase.com.

## Mara ya kwanza tu

```bash
unzip swift-tech-local.zip
cd swift-tech-main
bash scripts/setup-ubuntu.sh
```

Script ikisema umeongezwa kwenye kikundi cha `docker`: **toka (log out) na uingie
tena** (au restart PC), kisha endesha `bash scripts/setup-ubuntu.sh` tena.

## Kila unapotaka kuendesha website

```bash
cd swift-tech-main
bash scripts/start-local.sh
```

Mara ya kwanza inapakua Docker images (~1–2 GB), kwa hiyo inahitaji internet na
inachukua muda. Baada ya hapo inaanza haraka.

Fungua kwenye browser:

| Kitu | Anwani |
|---|---|
| Website | anwani ambayo Vite inaonyesha (kawaida http://localhost:8080) |
| Supabase Studio (kuona/kuhariri database) | http://127.0.0.1:54323 |
| Email za majaribio (reset password n.k.) | http://127.0.0.1:54324 |

Tables zote 23 na buckets 5 za picha zinaundwa zenyewe kutoka
`supabase/migrations/`.

## Kujifanya admin

1. Jisajili (Sign up) kwenye website.
2. Endesha:
   ```bash
   bash scripts/make-admin.sh email-yako@example.com
   ```
3. Toka (log out) na uingie tena → utaona `/admin`.

## Kusimamisha

- Website: `Ctrl + C`
- Supabase: `npx supabase stop` (data inabaki). `npx supabase db reset` = futa data yote, anza upya.

## Matatizo ya kawaida

- **`permission denied ... docker.sock`** → hujatoka na kuingia tena baada ya setup.
- **Port tayari inatumika (54321/54322...)** → `npx supabase stop --all`, kisha anza tena.
- **"Could not find the table"** → `npx supabase db reset`.
- `.env` ya zamani (ya cloud) imehifadhiwa kama `.env.cloud-backup`.
