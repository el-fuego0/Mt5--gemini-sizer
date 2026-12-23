# Ledger Prop Journal v14

Mobile-first, local-first trading journal inspired by the information hierarchy and restrained dark visual language in the supplied Orca Investment screenshots. This is an independent design direction, not a clone.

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
- Trade entry now has one optional TradingView screenshot upload, intended for a clear post-execution chart showing pair, entry, stop loss and take profit. Images are resized/compressed and stored locally.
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
- R calculations use trades with a positive recorded initial-risk amount. Total R and average R only cover those trades.
- Closed-trade drawdown is based on realised P&L only; it excludes floating P&L, deposits, withdrawals and intratrade equity.
- Drawdown percentage is an indicative comparison against recorded account size, not true account-equity drawdown.
- Calendar tiles and monthly totals display R only when every closed trade in that unit has a positive recorded initial-risk amount. If risk data is incomplete, realised P&L is shown instead.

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
