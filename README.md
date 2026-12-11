# Harusi ya Nawazi & Anna

The page the QR code on the entrance coupons opens: https://revolutor.github.io/harusi/

## Files
- `index.html`: the page (story, countdown, photos, venue, message wall)
- `img/`: photos for the hero and the gallery
- `google-apps-script.gs`: the small backend that stores guests' messages in a Google Sheet

## 1. Put the page online (GitHub Pages)
1. On GitHub (account REVOLUTOR) create a **public** repository named exactly `harusi`.
2. Upload `index.html`, `README.md` and the `img` folder (keep the folder name).
3. Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.
4. After a minute the page is live at https://revolutor.github.io/harusi/ (the QR code already points here).

## 2. Turn on the message wall (Google Sheet, about 10 minutes)
1. Go to sheets.google.com and create a new blank sheet. Name it "Jumbe za Harusi".
2. Extensions > Apps Script. Delete what is there and paste everything from `google-apps-script.gs`. Save.
3. Deploy > New deployment > gear icon > **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click Deploy, allow the permissions Google asks for (Advanced > Go to project > Allow).
5. Copy the **Web app URL** (it ends with `/exec`).
6. Open `index.html`, find the line `const API_URL = '';` near the bottom and paste the URL between the quotes:
   `const API_URL = 'https://script.google.com/macros/s/XXXX/exec';`
7. Upload the changed `index.html` to GitHub again. Messages now save to the sheet and show on the page.

Hide a message: in the sheet, change its `Onyesha` cell to `HAPANA`. It disappears from the page within 30 seconds.

## 3. Add the nikah photos
1. Put the photos in the `img` folder (JPG, ideally under 500 KB each), e.g. `nikah1.jpg`, `nikah2.jpg`.
2. In `index.html`, add them to the `PICHA` list near the bottom:
   `{src: 'img/nikah1.jpg', alt: 'Siku ya nikah'},`
3. Upload again.
