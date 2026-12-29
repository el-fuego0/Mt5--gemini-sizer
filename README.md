# Ledger Prop Journal V24 — Simplified Trade Entry

Mobile-first, local-first trading journal inspired by the information hierarchy and restrained dark visual language in the supplied Orca Investment screenshots. This is an independent design direction, not a clone.

## v15 feature set retained in v16
- Results-driven account progression: selected account size establishes the opening balance; current equity is calculated from net closed-trade results and separately recorded manual equity adjustments.
- Editable current account equity with a dated adjustment history and reason. Manual corrections change the equity record/curve but are not counted as trading P&L.
- Optional per-trade gross P&L, fees and commissions. Net realised P&L is used for account progression, equity curve, drawdown, expectancy, profit factor and all core performance analytics; gross P&L and total trading costs remain separately visible.
- Optional actual R result. R analytics use the entered actual R when supplied, or derive R from net realised P&L and a recorded initial-risk amount. Initial risk is not compulsory.
- Floating drawdown is not included. The journal focuses on completed trades and closed-trade drawdown.
- Account status is visually communicated, with breached accounts clearly red-flagged; historical records remain intact.
- Custom entry reasons remain stored as setup categories and included in setup analytics/breakdowns.
- Calendar month and year labels open a custom month/year selector while preserving the calendar context. Breakeven and no-trade days use subtly distinct tones.
- Journal pagination is a compact horizontal row, e.g. `Page 1/12 · 9 matching trades`.
- Equity curve rebuilt with timeframe controls (1M/3M/6M/1Y/ALL), left-to-right SVG draw animation, gradient fill, final-point pulse, touch/hover crosshair and a detailed tooltip. Motion respects reduced-motion preferences.
- Dashboard KPI cards use a restrained staggered reveal; numeric displays use tabular figures.

## v14 changes
- Refined professional UI system: Inter for headings/navigation/body, JetBrains Mono for numeric values, balances, dates and R-multiples.
- More polished brand header with restrained typography and a quiet gold accent.
- Working Day / Night appearance preference stored locally on the device.
- Responsive touch feedback, controlled shadows, subtle pressed states and keyboard focus indicators.
- System Health redesigned as a 2×2 grid with restrained circular progress indicators and clearer micro-labels.
- Calendar summary now shows the selected month's total R when all closed trades have recorded risk; otherwise it transparently shows realised P&L. The day tiles show signed R only when all closed trades that day have recorded risk, otherwise realised P&L.
- Long / Short analysis is composed into the calendar card.
- Journal now has an account filter, time-period filter (including custom dates), a three-metric summary (Net P&L, Trades and Win Rate), and numbered pagination (50 records per page).
- Equity-curve points can be tapped, clicked, hovered or keyboard-focused to show trade and cumulative results.
- PDF Summary and PDF Complete now open the current browser's print preview instead of opening a new tab. On Android Chrome, choose **Save as PDF** in the print interface. The Complete report includes every matching closed trade; chart evidence can optionally be included.
- Excel workbook and CSV report downloads use a browser-compatible attached download link.
- All confirmation prompts use an in-app Ledger dialog instead of native Chrome/system confirmation boxes. Tapping the modal backdrop dismisses the dialog; tapping inside its content does not.
- OCR and OCR dependencies have been removed completely.
- Trade entry now has one optional chart screenshot upload, intended for a clear post-execution chart showing pair, entry, stop loss and take profit. Images are resized/compressed and stored locally.
- Older trades using the previous `entryChart`, `exitChart` or `images` fields remain readable. When an old trade is edited, its first available legacy chart is carried into the new single-screenshot field; existing legacy images are retained.
- Data-only backups exclude chart images. Full backups continue to include them.

## Preserved
- Existing IndexedDB name (`ledger-phone-db`), object store (`journal`) and database version (1).
- Existing local-first storage and account/trade/review data model.
- Manual data backup, full backup, restore and monthly reminder workflow.
- Custom account types, existing analytics and trade breakdowns.
- Existing footer: `© 2026 EL_FUEGO. All rights reserved.`

## PDF export note
Web browsers do not allow a website to silently create and save a PDF file to the device. The PDF buttons therefore open the device/browser print interface. Select **Save as PDF** to create the file. This avoids pop-up blockers and works in the same tab.

## Data calculation notes
- Win rate includes breakeven trades in its denominator.
- R calculations prefer an entered actual R result; otherwise they derive R from net realised P&L divided by recorded initial risk. Trades without either source are excluded from R statistics.
- Closed-trade drawdown is based on net realised P&L only. Floating P&L is intentionally excluded.
- Manual equity corrections are stored separately from trading P&L and can be reviewed in the account editor.
- Calendar tiles and monthly totals display R only when all closed trades in that unit have a recorded/derivable R result. If R data is incomplete, net realised P&L is shown instead.

## Files
- `index.html` — application markup and responsive styling.
- `app.js` — local storage, trade management, analytics and report generation.
- `select-ui.js` — searchable select enhancement.
- `sw.js` — application-shell cache.
- `manifest.webmanifest` — PWA manifest.
- `manifest.json` — compatibility manifest retained from the previous package.
- `icon.svg`, `ef-monogram.svg` — application artwork.
- `style.css` — retained legacy style file; current application styling is in `index.html`.

## Install / deploy
Upload the contents of this folder to a separate test deployment first. Export a full backup before replacing any existing deployment. This package has not been deployed to the production Cloudflare Worker.


## V16 stability and review-history repair

- Fixed the report preview's best/worst trade rendering and aligned the on-screen trade table with all 13 displayed columns (gross P&L, fees, commission, net P&L and R).
- Account and trade changes are persisted before the interface refreshes; a rendering exception no longer prevents the write from being attempted.
- Added cautious recovery for the case where the IndexedDB record is empty but the older local browser record still contains accounts or trades. The existing IndexedDB name, object store and version remain unchanged.
- Added a Review History list with open and delete actions. At least one review note field must contain text before saving. Existing legacy review notes are migrated into the history list.
- Data-only backups now include review history; trade CSV includes gross P&L, fees, commission, net P&L and actual/derived R.
- Chart evidence is platform-neutral and labelled **Chart screenshot**. The existing `chartScreenshot` storage field remains unchanged for compatibility with existing records.
- Account and trade forms stay open when a storage write fails, allowing a retry; the draft record ID is retained to avoid creating duplicate entries on retry.
- Review-note migration also merges legacy notes whose period key is not already represented in Review History.
- Report navigation has its own error boundary so a report refresh cannot hide account or journal screens.

## Important local-data note

Ledger stores data in the browser on the device. Browser storage is separated by website origin (domain and protocol). When moving to a different test URL or deployment, export a full JSON backup from the old URL and import it at the new URL. Keeping the existing IndexedDB database name, object store and version preserves data when the app is updated on the same origin; it cannot make browser storage from a different origin appear automatically. Always keep a verified backup before testing a new deployment.


## V17 visual refinement

- Refined Ledger into a restrained graphite-and-brass visual system with cleaner typography, spacing, surfaces and responsive navigation.
- Reworked searchable dropdowns with a focused selection sheet, staged option reveals, improved selected states, search and reduced-motion support.
- Added subtle view entrance, card and control feedback using transform and opacity rather than layout animation.
- Kept existing data logic, IndexedDB identity, account/trade/review workflows, analytics and export features unchanged.
- Updated the service-worker cache key so installed PWAs can fetch the new interface.

This is a UI refinement build based on V16. Test on the separate deployment after exporting a full backup.


## V18 focused review notes and pagination polish

- Removed the full review-note editor and history list from the main Trading Review page. The page now has a compact **View review notes** section with a saved-note count and a separate **New review** action.
- Review History opens in its own dialog. Each saved entry shows its account/period and saved date/time; the reflection details remain collapsed until the user expands that entry.
- Expanded entries show What worked, Needs improvement and Next period focus, with Edit and Delete actions. Editing opens a separate focused editor dialog.
- Saving a review closes the editor and returns the user to the clean review overview. Blank reviews remain blocked. Existing review records and storage fields are unchanged.
- Reworked journal pagination so the `Page 1/12` indicator is vertically and horizontally centred within the pagination border, with the matching-trades count on the same line.
- Updated the service-worker cache key to V18 so the revised interface is fetched by installed PWAs.

V18 is a focused UI/UX change based on V17. It does not change the IndexedDB schema, trade calculations, account calculations or backup format. Test on the separate deployment and retain a verified backup before replacing any existing deployment.


## V20 — review workflow correction and interaction polish

- Restored the established Ledger header mark, LEDGER wordmark and TRADING JOURNAL divider. The header wording and existing visual identity remain unchanged; no new EL_FUEGO header branding was added.
- Restored the original inline Review Notes form inside the existing Trading Review screen. Removed the extra launcher/new-review editor flow and removed the separate editor modal.
- Added one compact View Saved Reviews control beside the existing form. It opens a modal containing a scrollable history list; each entry shows account/period and date/time, and its details stay collapsed until selected.
- New saves create separate history entries, including multiple reviews for the same account and period. Existing entries can be opened into the inline form for editing or deleted from history. Empty notes remain blocked. Existing IndexedDB name, object store, version and review data fields are unchanged.
- Added a central plus action in the navigation. It opens a compact chooser for Add Trade or Add Account and routes to the existing forms; it does not create another application tab.
- Added a restrained gold light-sweep on primary gold actions, the active navigation item, the central plus and the restored brand mark. Motion pauses for reduced-motion preferences.
- Removed the permanent gold emphasis from PDF Complete; all export buttons now have equal secondary styling.
- Footer copyright year is populated from the device's current year.
- Updated the service-worker cache key to V20.

V20 is a focused UI and review-flow correction based on V19. Existing account/trade calculations, IndexedDB schema, chart data, analytics, report generation and backup/restore logic were not intentionally changed. Test on a separate deployment and retain a verified full backup before replacing any existing deployment.


## V21 — navigation, mindset journaling and weekday performance

- Moved Trading Review and Performance Reports out of the primary navigation into a compact More dropdown beside Settings. The existing Review and Reports views and actions remain the same; only their entry point changed.
- Added a one-question mental check-in after a newly saved trade. It asks how the trader felt when taking the trade, supports optional context, and can be skipped without affecting the saved trade. Editing an existing trade does not unexpectedly reopen the prompt.
- Mood labels are stored on their trade records (`mentalState`, `mentalStateNote`, `mentalEvaluatedAt`), without changing IndexedDB database identity, store or version.
- Added performance-by-mental-state in Analytics and a matching mental check-in summary in Trading Review. These use the active account/date filters and compare mood tags against realised net P&L, win rate and available R data. The UI explicitly describes these as associations in the recorded data, not proof that a mood caused a result.
- Added a Monday–Sunday performance breakdown in Analytics showing trade count, win rate, net P&L and total realised R where R coverage is complete. It follows the existing Analytics account and period filters (All time, Last 30 days, This week, This month, Last 7 days, This year and Custom range). Partial R coverage is labelled rather than presented as a complete comparison.
- Added a restrained matte/clay depth treatment to the primary navigation icon tiles, a cleaner More dropdown, and tuned the existing gold light-sweep to be more legible while remaining intermittent and respecting reduced-motion preferences.
- Added mental state and optional context to report CSV and Settings CSV exports. Existing JSON backup/restore already carries trade fields, so no backup schema change is required.
- IndexedDB remains `ledger-phone-db`, object store `journal`, version 1. No account, balance, P&L, fees/commission, risk, R-multiple, equity-curve or drawdown calculation was changed.

V21 is a test build. Deploy separately, export a full backup first, and verify new trade save, skip/save mental check-in, Analytics filters, weekday rollups, Review summary, Reports/More dropdown and CSV exports before replacing any live deployment.


## V21 — navigation, mindset journaling and weekday performance

- Moved Trading Review and Performance Reports out of the primary navigation into a compact More dropdown beside Settings. The existing views and workflows remain intact; only their entry point changed.
- Added a single optional mental check-in immediately after a new trade is saved. It asks how the trader felt when taking the trade, supports optional context and can be skipped. Existing trades can receive or update a check-in from the trade editor.
- Mental states are stored directly on the related trade record. Check-ins attached to open trades are counted immediately as recorded/pending; P&L, win-rate and R comparisons use closed trades only and update when a trade is closed.
- Added mental-state performance comparisons to Analytics and Trading Review, with net realised P&L, win rate and available R data. Partial R coverage is clearly labelled, and the UI describes associations rather than claiming that mood caused an outcome.
- Added Monday–Sunday performance in Analytics: net realised P&L, trade count, win rate and realised R. The panel follows the selected account and date filters (All time, Last 30 days, Last 7 days, This week, This month, This year and Custom range). The best R weekday is only selected from weekdays with complete R coverage.
- Added restrained matte/clay depth to navigation icon tiles and tuned the More dropdown and intermittent gold sweep. Reduced-motion preferences remain respected.
- Added mental state and optional context to report CSV, Settings CSV and Excel trade exports. JSON backup/restore already carries trade fields; no schema migration was needed.
- Kept the local database identity (`ledger-phone-db`, object store `journal`, version 1) and existing account, trade, review, fees/commission, equity, chart and export workflows.

V21 is a test build. Deploy it separately, export a full backup first, and check that new trade saves, the optional mental check-in, menu routing, analytics filters, weekday aggregation, review summary and CSV/Excel exports work as expected before replacing any live deployment.


## V22 — centred navigation, workspace menu and active gold feedback

- Reordered the primary navigation to **Home · Accounts · + · Journal · Analytics**. On mobile the plus occupies the exact centre grid column. On desktop the navigation is a centred vertical rail with the plus placed between Accounts and Journal.
- Replaced the More/dots/caret control with a clean two-dimensional four-panel workspace-menu icon. The dropdown now contains Trading Review, Performance Reports, Export options (data backup, full backup and trades CSV), and Settings. The separate top-right Settings button was consolidated into this menu.
- Replaced the visually similar Accounts and Journal glyphs with distinct vector icons: account/contact card and bound notebook. Home and Analytics also use consistent vector line icons inside the existing matte icon tiles.
- Added a restrained breathing pulse to the central plus (3.8-second cycle) and the selected navigation icon (4.6-second cycle). Static performance bars and numerical results do not animate, so the visualisation does not imply changing data.
- Unified the recurring gold sheen at **11.5 seconds per cycle**. The visible sweep passes briefly, then rests. A click on a gold-accented control triggers an immediate one-off sweep through a JavaScript delegated click handler; it no longer waits for the next periodic pass.
- Kept reduced-motion support: recurring pulses and sweeps are disabled when the device requests reduced motion.
- Kept existing account/trade/analytics/review/report logic, IndexedDB identity (`ledger-phone-db`, store `journal`, version 1), export implementations and saved records unchanged. Updated the service-worker cache key to V22.

V22 is a test build based on V21. Export a verified full backup first, deploy separately, and verify the centred plus, menu routing, export actions, Settings dialog, and animations on the target phone before replacing any live deployment.


## V23 — balanced navigation and functional pre-save mindset check-in

- Stacked primary navigation icons above their labels on mobile and desktop. The mobile navigation now uses five equal-width columns with the central plus precisely in column three; the bar is capped at a comfortable width on larger phones/tablets.
- Refined the More menu into a more deliberate drop-down: soft downward reveal, restrained item stagger, subtle pointer notch, and a small icon rotation while open. Reduced-motion preferences disable these transitions.
- Fixed the Add Trade → Trader Mindset control. It now opens the mental evaluation while the trade is still a draft; saving the check-in attaches it to the draft, and saving the trade persists it with the trade record. The automatic post-save prompt remains available when no pre-save check-in was entered.
- Added a real Settings preference for the mental check-in prompt: **After save** (default, preserves previous behaviour) or **Manual only**. The pre-save Add check-in button works in either mode. The preference is stored locally in localStorage and does not alter IndexedDB or backup structure.
- Existing mental check-ins on saved trades remain editable and continue to feed existing mental-state analytics and reviews. No database migration or schema/version change was made.
- Existing account, trade, P&L, fees/commission, R, analytics, review, report, backup and restore logic was otherwise preserved. Updated the service-worker cache key to V23.

V23 is a separate test build. Export a full backup and test navigation, dropdown interaction, pre-save mindset, post-save prompt and editing an existing trade on the target device before replacing any live deployment.


## V24 — simplified trade-entry workflow

- Reorganized Add Trade so the routine fields remain visible: account, date, direction, instrument, gross realised P&L, entry reason, session, plan adherence, calculated net result, chart screenshot, notes and trader mindset.
- Moved optional execution prices (entry, stop loss, take profit, exit), quantity/lot size, initial risk, actual R, fees and commission into one expandable **More trade details** panel. The existing IDs and trade record fields are preserved, so calculations, analytics, exports and historical records continue to use these values when supplied.
- Existing trades automatically open the optional details panel when any of those stored technical fields has a value, preventing existing information from being hidden during editing. The panel is closed by default for new trades.
- Replaced the plain direction select presentation with clear, selectable Long/Buy and Short/Sell cards and simple directional SVG icons. The original `direction` select remains as the form's data source.
- Simplified chart screenshot UI; the explanation is reduced to one short optional/device-storage line, attachment is a compact action, and saved images render as a small preview.
- Screenshot storage compression is now consistently JPEG at a maximum 1600px longest edge and 78% quality. Compression errors are surfaced to the user rather than silently falling back to storing an uncompressed original.
- No IndexedDB database/store/version change. Existing trade objects and field names remain intact. Updated service-worker cache key to V24.

V24 is a separate test build. Test new trade creation, editing trades with historical technical details, net P&L after costs, chart attachment on Android, backup/restore and reports before replacing a live deployment.


## V25 — EL_FUEGO premium visual and navigation refinement

- Refined the shared Ledger visual system around a richer black-and-metallic-gold palette, with consistent surfaces, borders, controls, overlays and secondary panels across the app.
- Rebalanced the Dashboard heading, filters and metric tiles; added responsive tile sizing and restrained entrance/hover motion. Reduced-motion preferences remain respected.
- Replaced the C-shaped PWA launcher mark with a clear black **L** on a dimensional gold background. Added 192px and 512px PNG launcher assets while keeping the app's short name **Ledger**.
- Made the Ledger header brand keyboard-accessible and clickable; it returns to Home from the app's sections.
- Removed automatic focus from searchable select sheets so opening a dropdown no longer forces the system keyboard. The search field remains available when the user taps it.
- Restyled analytics comparison headings without underlines and added a compact, clear “Compare all” action cue.
- Reworked trade-history rows into a responsive hierarchy for instrument/direction, account and setup context, result, outcome/plan and delete action.
- Bumped the service-worker cache to V25 so the updated shell and launcher icons are refreshed on deployment.
- No account/trade calculations, IndexedDB database identity (`ledger-phone-db`), object store (`journal`), database version, saved-record fields, backup/restore logic or offline workflows were intentionally changed.

V25 is a visual test build. Before replacing a live deployment, export a full backup, deploy separately, then verify Dashboard layout, brand-to-Home navigation, searchable dropdown keyboard behaviour, analytics comparison actions, trade-row layout, PWA installation/icon and offline launch on the target phone.
