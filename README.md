# Ledger Prop Journal v11

Mobile-first, local-first trading journal. v11 is cumulative: it retains the v8 journal, account, calendar, trade editing, screenshot, export and individual analytics drill-down features, and adds the comparative analytics and Trading Review foundation, plus expanded analytics and plain-language explanations.

## What's new
- Compare all setups, instruments, sessions and directions together for a selected period.
- Comparison metrics: closed trades, win rate, wins/losses/breakevens, net P&L, profit factor and average R.
- Period filters: all time, last 7 days, last 30 days, this week, this month, this year and custom date range.
- Retain individual category drill-down with trade history and period grouping (daily, weekly, monthly, yearly).
- New Trading Review section with period summary, monthly/yearly progression, best setup/instrument and editable review notes.
- Review notes are saved locally in the existing journal database and included in JSON backups.

## v11 analytics upgrade
- Added plain-language information icons to analytics and Trading Review metric cards and section headings. Each explanation is concise (no more than two short paragraphs) and describes the meaning and practical interpretation of the metric.
- Added expectancy per closed trade, average winning R and risk-data coverage to Analytics.
- Added maximum closed-trade drawdown and a drawdown review showing maximum drawdown, current drawdown and cumulative realised P&L.
- Drawdown is deliberately labelled as closed-trade drawdown. It excludes floating P&L, deposits, withdrawals and intratrade equity changes; no unsupported percentage or prop-firm breach estimate is presented.
- Existing IndexedDB name, version, object store, account/trade fields, local backup/import workflow and review-note storage are retained. No new trade fields or backend are required.
- Service-worker cache name is bumped to `ledger-phone-v11-analytics-explainer-1`.

## Important data-safety notes
- IndexedDB database remains `ledger-phone-db`, version 1, object store `journal`, key `main`.
- Existing `accounts` and `trades` data structures are retained. A new optional top-level `reviews` object stores review notes; older backups without it remain valid.
- The service-worker cache name is bumped to `ledger-phone-v11-analytics-explainer-1` so the new app shell is fetched.
- Do not change the deployed Worker origin or clear browser/site data. Export a JSON backup before upgrading.

## New repository and safe preview
Create a **new, separate GitHub repository** for this v11 analytics build and upload the extracted ZIP contents (all seven project files are at the archive root). Keep the existing Ledger repository and production Cloudflare deployment untouched while reviewing this version.

For an initial preview, use a separate Cloudflare Pages/Worker project and a separate preview URL. IndexedDB is scoped to the website origin, so a preview URL will not automatically see the trades stored by the existing production URL. Do not replace the production app until the new version has been reviewed, tested with a backup copy, and a safe data-continuity plan is agreed.

## Verification
- `app.js` passes Node JavaScript syntax validation. The analytics additions are static-code checked but have not been fully regression-tested in a live browser against the user’s real IndexedDB data.
- ZIP integrity and expected root files should be checked before deployment.
- This package has not been fully regression-tested in a live browser against the user's real IndexedDB data. Back up first and verify the existing journal, account list, trade edit/delete, screenshots and exports after deployment.


## Monthly backup and export update
- Removed **Save Backup to Drive** because the app cannot reliably write directly into Google Drive. The data backup is downloaded and uploaded manually by the user.
- Settings presents three clearly described exports: data backup (JSON, no screenshots), full backup (JSON including screenshots), and trades spreadsheet (CSV for analysis, not restoration).
- The dashboard includes a monthly in-app backup reminder due on the last day of each month. If a month is missed, the reminder remains overdue until the user confirms that the upload has been verified in Google Drive.
- The reminder completion period and timestamp are stored locally and included in data-only JSON backups, so they can travel with a restored journal.
- The reminder is an in-app reminder shown when Ledger is opened; it does not claim to send background notifications.
- Restore continues to accept older full JSON backups and data-only backups. Older backups without reminder metadata remain valid.
- No Google OAuth, Drive API, new backend, or account credentials are required.


## v12 — Custom account types, scalable journal and EL_FUEGO signature

- Fixed the account editor so selecting **Custom** reveals a required custom account-type input. The custom label is saved separately and displayed in account selectors and account cards. Existing standard account types and legacy custom values remain readable.
- Removed the hard-coded 999-trade journal display ceiling. The journal now renders 50 matching trades at a time and offers **Load 50 more** until the complete filtered history is visible. Search now checks instrument, setup, notes, session, direction, plan, date and account name/label.
- Added hover/focus trade details to equity-curve points using native SVG titles, without adding a charting dependency.
- Added a discreet EL_FUEGO footer signature with an interlocking EF monogram, black/white/gold treatment and **BUILT TO EXECUTE** slogan. The existing Ledger header is unchanged.
- Kept the IndexedDB database name/version and backup data structure unchanged.

The updated build should be tested in a separate preview origin before production deployment. Browser regression testing is still required, particularly account edit/restore flows and large journals.
