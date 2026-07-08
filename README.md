# Bill Generator — in-browser bill & receipt generators (ToolWizHub)

Fill a form, watch a live preview, then print or download as an image — **100% in
your browser. Nothing is uploaded.** No signup, no tracking.

- **Live**: https://bill-generator.toolwizhub.com
- **Generators**: Retail GST Invoice · Driver Salary Slip · Book Receipt

## Run
```
npm run site      # python3 -m http.server 8092 → http://localhost:8092
```
Fully static — deploy the folder to any static host (Cloudflare Pages).

## Layout (static, no build)
- `index.html` — hub dashboard
- `pages/` — one generator per page (self-contained: preview markup + JS)
- `css/bill-generator-theme.css` — shared ToolWizHub dark-glass chrome (app bar, forms, buttons)
- `assets/` — brand + sample images

Each generator keeps its own document-preview styling so the output looks like a
real printed invoice/slip/receipt; Bill Generator only restyles the surrounding editor UI.

## Note
This tool only generates documents you issue **as yourself** (your invoices, your
salary slips, your receipts). It intentionally does **not** replicate branded
third-party receipts.
