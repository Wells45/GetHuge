# GetHuge — Ready-to-Host PWA Package

## Files Included
- `index.html` — Your full GetHuge workout tracker (with PWA metadata & optional Google Sheets Sync panel in **History**).
- `manifest.json` — Tells iOS/Android to install GetHuge full-screen on your home screen.
- `sw.js` — Lightweight service worker for fast repeat loads and spotty gym Wi-Fi.
- `icon-192.png`, `icon-512.png` — App icons matching GetHuge's dark & red theme.
- `google_sheets_sync.gs` — Optional Apps Script backend for syncing workouts back to your Google Sheet.

## 1. Host for Free (2 minutes)
Pick any free HTTPS static host:
- **Netlify Drop:** Go to https://app.netlify.com/drop and drag this entire folder onto the page.
- **GitHub Pages:** Upload these files to a public or private GitHub repo, then enable **Settings → Pages → Deploy from branch (`main`)**.
- **Cloudflare Pages:** Upload this folder via **Workers & Pages → Upload assets**.

## 2. Install on Your Phone
- **iPhone (Safari):** Open your hosted URL → tap the **Share** button → **Add to Home Screen**.
- **Android (Chrome):** Open your hosted URL → tap the **⋮ menu** → **Add to Home screen / Install app**.

## 3. Optional: Sync with Google Sheets
1. Open your **TrainWise Workouts** Google Sheet.
2. Go to **Extensions → Apps Script**.
3. Paste the contents of `google_sheets_sync.gs` and click **Save**.
4. Click **Deploy → New deployment → Web app**.
5. Choose **Execute as: Me** and **Who has access: Anyone**, then deploy and copy the `/exec` URL.
6. In GetHuge, open **History → Google Sheets Sync**, paste the URL, and click **Push** or **Pull**.
