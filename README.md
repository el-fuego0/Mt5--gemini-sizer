# Ledger Prop Journal v13 — Orca-inspired refurbishment

Mobile-first, local-first trading journal. This package is built from the supplied Ledger source and keeps the existing IndexedDB database (`ledger-phone-db`, version 1, object store `journal`, key `main`) and record structure compatible.

## v13 interface and workflow upgrades
- Refined institutional dark interface inspired by the supplied Orca dashboard and performance screenshots; it is a design reference, not a clone.
- Desktop layout uses a compact left navigation rail; mobile layout uses a bottom navigation bar and responsive metric cards.
- Refined dashboard, analytics surfaces, tables, controls, typography, spacing, calendars and chart panels.
- Dashboard trading-health indicators for plan adherence, risk-data coverage, loss streak and open trades; analytics adds a deeper long-versus-short comparison.
- Footer is reduced to the single requested copyright line.
- New Performance Reports section with weekly, monthly, quarterly, yearly and custom date ranges; account filter; summary and complete print/PDF reports; multi-sheet XLSX workbook; CSV export.
- Report metrics include realised P&L, wins/losses/breakevens, win rate, profit factor, Total R, Average R, expectancy in R, average winning/losing R, maximum closed drawdown, indicative drawdown relative to recorded account size, risk coverage, plan adherence, best/worst trades and category breakdowns.
- Report preview shows up to 100 most recent matching closed trades; exported complete reports contain all matching closed trades.
- Separate TradingView entry/setup and exit/follow-through chart evidence fields. Existing generic `images` screenshots remain supported. Legacy trades without the new chart fields remain valid.
- Images are compressed locally; entry/exit chart images retain up to 2200 px on the longest side to preserve chart-label legibility.
- Optional local OCR uses Tesseract.js in the browser to read visible pair, date, direction, entry, SL and TP labels. It is not a paid AI service and does not transmit the chart to an AI endpoint. The OCR engine and English model are downloaded on first use from jsDelivr; first use therefore requires internet. Later offline availability depends on browser caching. Manual entry and correction remain available.
- OCR only fills information it can detect; uncertain or missing values must be entered manually. Direction/price relationships are checked before saving, but user confirmation is required.
- Supports pasting a copied image into the chart paste area on browsers that expose image data to the paste event. File upload remains the reliable option on mobile.

## Preserved functionality and data safety
- Existing account and trade management, custom account type, search/filter, journal pagination, dashboard, analytics, breakdowns, calendar, review notes, metric explanations and monthly backup reminder.
- Existing IndexedDB database name/version and object store are unchanged. No database reset or schema migration is required.
- Legacy `images` fields are retained. New optional `entryChart` and `exitChart` fields are additive.
- Data-only backup continues to exclude all chart images (legacy, entry and exit); full JSON backup continues to include trade records and attached image data.
- Existing manual JSON backup/import and monthly reminder remain in place. No Google Drive API, cloud sync or paid API added.
- CSV / Excel / PDF performance reports are generated locally. PDF uses the browser's print dialog; choose Save as PDF.
- Service worker cache is versioned `ledger-phone-v13-orca-reports-ocr-1`.

## Notes and limitations
- Closed-trade drawdown is based on realised P&L only; it does not include floating P&L, deposits, withdrawals or intratrade equity. Its percentage is an indicative comparison against recorded account size, not actual account-equity drawdown.
- R metrics use only closed trades with a positive recorded initial risk. Total R and expectancy are based on that risk-recorded subset; the report shows the data coverage.
- The OCR is best-effort text recognition, not a trade-data verification engine. TradingView screenshots with visible, labelled prices are easiest to read. OCR never guarantees correctness.
- The uploaded source archive's README label was v11, while its service-worker cache and included fixes were later; this package uses the supplied source content as the working baseline.

## Deployment
Upload the contents of this folder to a separate test deployment first. Verify that existing data appears before switching your normal app URL. Do not clear browser/site data. Export a full JSON backup before upgrading, especially if chart images matter.
