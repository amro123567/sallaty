# Sallaty – Online Shop 🎄

A static online shop for GitHub Pages. You don't need a server or a database, and orders arrive on WhatsApp.

## ⚡ First thing to do
Open `js/config.js` and set your WhatsApp number:
```js
WHATSAPP_NUMBER: "96170000000",   // 961 + your number, no +, no spaces, no leading 0
```
Examples: `70 123 456` → `"96170123456"` · `03 123 456` → `"9613123456"`

## 🚚 Delivery fee & free-delivery threshold
In `js/config.js`:
```js
DELIVERY: { FEE: 3, FREE_THRESHOLD: 30 },
```
Orders with a subtotal of `FREE_THRESHOLD` or more get free delivery; below that, `FEE` is added. The cart shows "Add $X more for free delivery", and the WhatsApp order includes the delivery line and final total. Every on-page text updates automatically (`{threshold}` / `{fee}` in `i18n.js` and `ANNOUNCEMENTS`). Only the `<meta>` descriptions at the top of the `.html` files have "$30" written in by hand, so update those too if you change the threshold.

## 📁 Files
| File | What it's for |
|---|---|
| `js/config.js` | WhatsApp number, theme, **delivery fee & free-delivery threshold**, Instagram, top-bar messages, delivery time, return policy |
| `js/products.js` | **All products, categories and offer banners** |
| `js/i18n.js` | All website text in English + Arabic |
| `js/cart.js` / `js/main.js` | Site logic (no need to edit) |
| `css/style.css` | Design (colours are at the top) |
| `assets/` | Logo, favicon, product images |

## 📊 Easiest way: manage products from a Google Sheet (recommended)
With this set up, you add, edit, discount or hide products in a Google Sheet, even from your phone, and the website updates by itself. You don't need to touch code or GitHub again.

**One-time setup (5 minutes):**
1. Go to [sheets.google.com](https://sheets.google.com) and create a blank sheet.
2. Click **File → Import → Upload** and choose `sallaty-products-template.csv`, then select **Replace current sheet**. Your 12 products appear as rows.
3. Click **File → Share → Publish to web**. Choose your sheet tab (not "Entire document") and **Comma-separated values (.csv)**, then click **Publish**.
4. Copy the link (it looks like `https://docs.google.com/spreadsheets/d/e/2PACX-…/pub?output=csv`).
5. Paste it into `js/config.js`:
   ```js
   PRODUCTS_SHEET_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-…/pub?output=csv",
   ```
   Then upload `config.js` to GitHub one last time.

**Columns** (one row = one product; only `name` and `price` are required):
| Column | Example | Notes |
|---|---|---|
| id | p013 | Unique. Don't change it after customers have shared the link |
| name / name_ar | Santa Hat / قبعة بابا نويل | |
| category | Gifts | Use an existing one, or write a new name and it's created automatically |
| price | 18 | |
| old_price | 25 | Fill it in to put the product **on offer**. Clear it to end the offer |
| offer_ends | 2026-12-20 | Optional countdown |
| images | p013-1.jpg \| p013-2.jpg | File names in `assets/products/`, **or** Google Drive / any image links, separated by `\|` |
| short_description / short_description_ar | | One line |
| description | | Full text |
| features | Soft \| Warm \| Gift box | Separated by `\|` |
| sizes | S, M, L | Leave empty if none |
| colors | Red, Navy | Leave empty if none |
| tags | gift, new, bestseller | `gift` puts it in the Gifts section |
| in_stock | yes / no | |
| featured | yes / no | Shown first |
| hide | yes | Hides the product without deleting the row |

**Photos from your phone:** upload them to Google Drive, right-click → **Share** → "Anyone with the link", copy the link and paste it in the `images` column. Use square photos.

⏱️ Google takes about **5 minutes** to show changes on the published sheet. If the sheet ever can't be reached, the site uses the last version it loaded, and if there isn't one it falls back to `products.js`.

---

## 🛍️ Add or edit a product (without Google Sheets)
1. Put the photos in `assets/products/` (e.g. `p013-1.jpg`, `p013-2.jpg`).
2. In `js/products.js`, copy an existing `{ ... },` block, paste it at the end of the list, and edit it:
```js
{
  id: "p013",                        // must be unique
  name: "Red Velvet Gift Box",
  category: "gifts",                 // decor | gifts | fashion | beauty (or add your own in CATEGORIES)
  price: 30,
  oldPrice: 40,                      // optional → makes it an OFFER (−25% badge, shows in Christmas Deals)
  offerEndsAt: "2026-12-24",         // optional → "Ends in" timer
  images: ["assets/products/p013-1.jpg", "assets/products/p013-2.jpg"],
  shortDescription: "One short line",
  description: "Full description…",
  features: ["Feature 1", "Feature 2"],
  variants: { Size: ["S", "M"], Color: ["Red", "Navy"] },   // optional; delete the line if not needed
  tags: ["gift", "new"],             // gift → "Perfect Christmas Gifts" section · new · bestseller
  inStock: true,                     // false → "Out of stock" + "Ask on WhatsApp"
  featured: true,                    // shown first
  ar: { name: "علبة هدايا", shortDescription: "سطر قصير" }   // optional Arabic text
},
```
- **To put something on offer**, add `oldPrice` higher than `price`. To end the offer, delete `oldPrice`.
- **To change the big offer banners**, edit `OFFER_BANNERS` at the bottom of `products.js`.

**Photos:** square, 1000×1000 px, under 200 KB, JPG or WebP, plain light background. You can use [squoosh.app](https://squoosh.app) to shrink them.

## 🎅 After Christmas
In `js/config.js`, change:
```js
THEME: "default",
```
That removes the snow, ribbons, countdown and decorations, leaving the clean navy and white brand look. Also update the top-bar messages (`ANNOUNCEMENTS`) and the hero text in `js/i18n.js` (`heroEyebrow`, `heroTitle`, `heroSub`).

## 🚀 Publish on GitHub Pages
1. Create a free account at github.com, then click **New repository** and name it, e.g. `sallaty`. Set it to **Public**.
2. Click **Add file → Upload files** and drag in **everything inside this folder** (index.html, css, js, assets…), then click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then **main**, then **/(root)**, then **Save**.
4. After 1–2 minutes your shop is live at `https://YOUR-USERNAME.github.io/sallaty/`.

To update it later, upload the changed files again (same names) and commit.

**Custom domain (optional):** buy a domain such as `sallaty.shop`, add it under Settings → Pages → Custom domain, and follow GitHub's DNS instructions.

## How ordering works
Customer adds to cart → fills in name, phone, governorate, area and address → presses **Send order on WhatsApp** → WhatsApp opens with the full order (items, variants, subtotal, delivery fee or FREE, total, order number) → they press send → you confirm the order and deliver it, cash on delivery.

The language (EN/عربي), snow on/off, and cart are saved in the visitor's browser.
