# JK Billing Pro — Free Customer Test Edition v1.1

A responsive, installable shop-management web app prepared for free customer testing. This is a beta/testing release, not a paid commercial SaaS product.

## Features
- Dashboard: today's sales and expenses, low-stock count, total stock and recent invoices
- Sales and printable invoices: multiple products, discount and payment-method record
- Inventory: products, SKU/barcode text, purchase price, selling price, stock and low-stock threshold
- Customer directory and purchase history
- Expense records
- Reports: all-time sales, expenses, invoice count, average invoice and last-7-days sales
- Smart calculator with fixed and percentage discount
- Feedback form with 1–5 rating, bug reports and feature requests
- Export feedback as CSV for sharing with the app owner
- CSV exports for products and invoices
- Shop profile, JSON backup and restore
- PWA manifest and service worker for installable/offline app shell

## Explicitly not included
- No Outstanding Dues or customer credit ledger
- No amount-due dashboard, due collection, or post-sale payment collection
- No subscription, licensing, paid plans, or payment gateway
- No cloud sync, server login, or multi-user accounts

## Free customer testing process
1. Share the GitHub Pages URL with testers and explain this is a free beta.
2. Ask each tester to use the app with sample or non-sensitive business data first.
3. Ask testers to open **Feedback & Rating**, select a rating, choose a feedback type and describe their experience.
4. Feedback is stored in that tester's browser. They must use **Export feedback CSV** and send the exported file to you; entries do not automatically reach the app owner.
5. Ask testers to report device/browser, steps to reproduce, expected result and actual result for bugs.
6. Review feedback, fix issues, test backups/restores and print layouts, then publish a new version.

## Publish free with GitHub Pages
1. Extract this ZIP.
2. Create a GitHub repository, e.g. `jk-billing-pro`.
3. Upload `index.html`, `manifest.json`, and `sw.js` to the repository root.
4. Open Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
5. Wait for deployment and open the HTTPS Pages URL.
6. On Android Chrome, choose Install app / Add to Home screen.

## Important limitations and safe testing
- Data is stored in the browser's localStorage on that device. It does not automatically sync between devices or testers.
- Browser reset, clearing site data, or device loss may remove records. Download backups regularly.
- The app is not a GST-certified accounting product. Check local tax/invoice requirements before using it for statutory records.
- No online account security or server-side access control is included. Do not enter highly sensitive customer data, card data, passwords or identity numbers.
- The feedback form stores responses locally. It does not transmit them automatically. Export and share the CSV manually.
- Use sample/test records first and independently verify totals and stock before relying on it in live operations.

## Future paid launch checklist (not enabled in this free edition)
Before charging customers, plan secure shop accounts and data separation, cloud database and backups, role permissions, audit history, privacy policy, terms of service, support process, licensing/subscription management, payment integration, migration strategy and security testing. Do not advertise these features until implemented and tested.
