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

## Project rules
- The WhatsApp channel link lives only in `src/lib/site.ts` (one place to change it).
- The brand logo is `src/assets/logo.png`, imported in code (hashed URL, so a stale cached copy can never show); `public/favicon.png` is derived from it, so regenerate both together.
- Single dark theme: `:root` in `src/styles.css` holds the dark tokens; no light/dark toggle.
- Video data access goes through `src/lib/videos.ts` with the browser client; row-level rules (not app code) decide who sees or changes what, so no server functions are needed.
- The `videos` storage bucket is private (public buckets are blocked in this workspace); playback and download use signed URLs, and download adds `&download=<name>` to the same URL.
- Admin = `admin` row in `user_roles`; emails in `admin_emails` get it automatically on first sign-in. Admin page lives under `src/routes/_authenticated/`.
- Inner pages (everything except `/`) wrap content in `SiteShell` for the shared header.
