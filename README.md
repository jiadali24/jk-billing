# JK Billing

Responsive shop-management and billing web app published from this existing repository.

## Current modules
- Dashboard: today's sales and expenses, low-stock alerts, stock quantity and recent sales
- Sales invoices: multi-item bills, discounts, payment method, stock deduction and print
- Purchase invoices: supplier, date, item quantities and unit purchase cost; saving a purchase increases stock and updates product purchase cost
- Inventory: add, edit, search and delete products with SKU/barcode text, category, purchase price, selling price, stock and low-stock threshold
- Owner-managed categories: starter choices include Grocery, Electronics, Mobile Accessories and General Store; the shop owner can add more categories while entering products
- Customers, expenses, reports and smart calculator
- CSV exports, JSON backup and restore
- Installable PWA shell with service-worker cache

## Important limitations
- This is a browser-based single-device app. Records are stored in that browser's local storage; they do not sync between devices or users.
- Download backups regularly. Clearing browser data or losing the device can remove records.
- No Outstanding Dues/customer credit ledger is included, as previously requested.
- No server login, cloud database, multi-user permissions, automatic cloud backup, payment gateway or subscription system is included.
- This is not certified GST/accounting software. Verify tax and statutory invoice requirements before using it for official accounting.
- Use sample data first and verify totals, stock and printouts before relying on it for live business records.

## GitHub Pages
This repository is intended to publish from the `main` branch and repository root (`/ `). In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. If Pages is already enabled, new commits deploy automatically.

## Files
- `index.html` — main application
- `upgrade.js` — purchase invoice module
- `manifest.json` — installable app metadata
- `sw.js` — offline app-shell cache
