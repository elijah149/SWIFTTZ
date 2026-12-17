<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## SWIFT TECH rules
- Brand colors live only as tokens in src/styles.css (--brand-*); components use semantic classes. Why: the brief requires one central place to retune brand colors.
- Static catalogue structure (categories, kits, services) lives in src/lib/catalog.ts until Lovable Cloud tables replace it. Why: no invented products/prices before real data exists.
- Shared site chrome is in src/components/site and mounted in __root.tsx. Why: one header/footer for all pages.

- Site photography is SWIFT TECH's own workshop pictures, mapped by subject in src/lib/photography.ts. Use a photo the owner supplied before sourcing anything else; a third-party image ships only with its source and licence recorded. Why: the owner gave real photos of their own work and wants those shown instead of stock imagery.
- Render content photos through SiteImage (credits adapt to own vs licensed photos) with optional zoom; PageHero accepts a route photo. Why: keep accessible proportions, attribution and error states consistent.
- Mark people photography with SitePhoto.framing; SiteImage preserves its full 4:3 frame and PageHero uses a top-aligned background with a taller frame and bottom-weighted overlay. Product contain frames use the photo-product token and multiply blending in both inline and zoom views. Why: keep people visible in editorial images, restore photo backgrounds and avoid harsh white image rectangles in dark mode.
- Staff accounts are created by an admin from /admin via the createStaffAccount server function (admin check server-side, service-role client, staff role replaces student). Why: the owner creates employee accounts directly instead of email invites.
