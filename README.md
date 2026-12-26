# RST Billing (demo)

**Live demo: https://rst-billing-demo.vercel.app**

A GST billing app for a small medical supplies business: make a bill, print or share it as a one-page A4 PDF, track who has paid, prepare the monthly GST sheets and see sales and profit. It works on phones and laptops.

**This is a demo copy. Every customer, bill, payment, price, bank and tax detail is invented.** It has no server and no keys: bills you add are kept only in your own browser.

## Run it

```
npm install
npm run dev
```

## How it is built

- React, TypeScript and Vite for the home screen
- HTML, CSS and JavaScript for the bill, payments, GST and sales pages (`public/legacy`)
- jsPDF for PDFs
- The full version stores its data in Supabase (Postgres; see `schema.sql`). Here `public/legacy/demo-db.js` answers the same calls from browser storage.
