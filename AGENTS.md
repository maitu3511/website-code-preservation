<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the office scroll walkthrough exclusive to Home; Portfolio uses a normal-flow image cover to avoid inheriting the long tour track.
- Synchronize the selected page title and top scroll position after hash-based page changes; hashes may also match section IDs and trigger native anchor scrolling.
- Keep the logo and visiting-card concept galleries in a dedicated data module; migrate only those categories from older saved portfolios so unrelated edits remain intact.
- Use one shared transparent logo asset for site branding and the welcome screen; keep welcome-specific styling scoped so other pages retain their design.
- Keep category filtering and one-time client additions in dedicated portfolio data modules; migrate older saved portfolios without overwriting unrelated edits or re-adding deleted samples on every load.
- Keep replacement creative galleries in a dedicated data module and apply replacements only on a storage-version migration, preserving unrelated saved categories and later deletions.
