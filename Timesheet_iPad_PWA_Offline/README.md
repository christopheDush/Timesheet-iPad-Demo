# Timesheet iPad offline PWA starter

This is a **demo-only PWA scaffold**, not the approved V5 interface itself. No real employee data, company API credentials, or production endpoints are included.

## Preserve the approved V5 interface

1. Download your previously approved `Timesheet_Tablet_Interface_V5.html`.
2. Rename it `index.html` and place it in this folder, replacing the placeholder.
3. In the `<head>` of that HTML, insert:

   `<meta name="theme-color" content="#245964">`

   `<link rel="manifest" href="./manifest.webmanifest">`

4. Immediately before `</body>` insert:

   `<script src="./pwa-init.js"></script>`

Do not otherwise alter V5. It retains its existing prototype logic and demonstration employees.

## Test and install on iPad

1. Deploy this folder to an **IT-approved HTTPS host**. Do not upload confidential files to public hosting. A private GitHub repository alone is **not** a website.
2. Open the HTTPS page in Safari on iPad while online.
3. Share > Add to Home Screen > Open as Web App > Add.
4. Launch it once online to allow the app shell to cache.
5. Turn on Airplane Mode and relaunch. The static interface should load from the service-worker cache.

## Offline drafts and security

- The approved V5 prototype uses browser-local draft storage. This starter **does not implement encrypted IndexedDB storage**, robust sync, or durable backup.
- Safari may evict website storage. **Never treat browser storage as the only copy of important timesheets.**
- Do not store real employee information or production timesheets on a personal iPad before IT approves device policy, encrypted storage, and secure synchronization.
- Offline submissions must remain disabled. When the company API is approved, implement a server-validated sync queue with conflict handling, idempotency keys, and explicit submission.
- No NAV or SharePoint access is included.

## Validation

Service worker and JavaScript syntax can be checked with `node --check sw.js` and `node --check pwa-init.js`. Actual offline behavior requires HTTPS hosting and an iPad browser test.
