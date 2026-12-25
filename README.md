# Suyash Bhasme — Freelance Portfolio

A fast, no-framework portfolio site (plain HTML, CSS and JavaScript).
**All content lives in `js/data.js`**, so you update the site weekly without touching the HTML.

```
suyash-portfolio/
├── index.html        ← page structure + SEO tags (rarely edited)
├── css/style.css     ← design (colours are variables at the top)
├── js/data.js        ← ✏️ YOUR CONTENT: edit this every week
├── js/main.js        ← renders the site from data.js (rarely edited)
├── assets/
│   ├── images/       ← put project covers, your photo, og-image.png here
│   └── favicon-notes.txt
└── README.md
```

---

## 1. Run it in VS Code

1. Unzip the folder and open it in VS Code (**File → Open Folder**).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**. The site opens and refreshes every time you save.

(You can also just double-click `index.html`. Everything works without a server, except Formspree sending, which needs the site to be online.)

## 2. First-time setup (15 minutes)

Open `js/data.js` and search for **`[REPLACE]`**. Also press **F12 → Console** in the browser: it lists every placeholder still left.

| What | Where in data.js | Notes |
|---|---|---|
| Email | `contact.email` | Email button stays hidden until you set it |
| WhatsApp | `contact.whatsappNumber` | Digits only with country code, e.g. `919876543210`. The WhatsApp buttons stay hidden until set |
| Social links | `social` | Any link still containing `[REPLACE]` is hidden automatically |
| Contact form | `settings.formspreeId` | See below |
| About text | `about.paragraphs` | Add your real story; add a photo path in `about.photo` (or stay faceless: the monogram is shown) |
| Prices | `services`, `pricing`, `calculator` | Suggested INR starting prices; change to suit you |
| Site URL | `index.html` → `og:url` | After you deploy |

### Make the contact form work (Formspree, free)
1. Create a free account at **formspree.io** → **New Form**.
2. Copy the form ID (the part after `/f/` in the endpoint URL, e.g. `xyzabcde`).
3. Paste it in `js/data.js` → `settings.formspreeId`.
4. Submit a test message from your live site and confirm the first email in Formspree.

Until you do this, the form falls back to opening the visitor's email app.

## 3. Weekly update checklist (about 10 minutes)

- [ ] **Add a build-log entry**: in `buildLog.entries`, copy the example block and paste it at the **top**. Change `week`, `date`, `title`, `notes`.
- [ ] **Update "Currently building"**: change `currentlyBuilding.title`, `progress` (0–100), `tech`, `updated`.
- [ ] **Add or upgrade a project**: copy a block in `projects`, give it a unique `id`, a `category` from `categories`, and drop a cover image into `assets/images/`.
  When it's a real client job set `isConcept: false` and write the real result.
- [ ] **Add a testimonial** (only with the client's permission):
  ```js
  testimonials: [
    { quote: "Delivered earlier than promised.", name: "Client Name", role: "Owner, Shop Name" }
  ],
  ```
  The testimonials section appears automatically once the list has an item.
- [ ] **Update the offer counter**: after winning a client, raise `offer.spotsTaken` (1 → "2 of 3 spots left"). At 3 the banner hides itself.
- [ ] **Update stats**: raise `projects completed` / `happy clients`. Zero values stay hidden.
- [ ] **Availability**: set `hero.availability.available` to `false` when you're fully booked.
- [ ] Save, check in Live Server, then deploy (below).

### Honesty tip
Keep the "Concept project" labels until you have real work. Clearly labelled concepts build trust; unlabelled ones destroy it.

## 4. Deploy free

### Option A: Netlify (easiest)
1. Go to **app.netlify.com/drop** (create a free account).
2. Drag the whole `suyash-portfolio` folder onto the page. Your site is live in seconds.
3. To update later: **Deploys → drag the folder again** (or connect a GitHub repo for automatic updates).

### Option B: GitHub Pages
1. Create a GitHub repo (e.g. `portfolio`) and upload all files (keep `index.html` at the top level).
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
3. Your site appears at `https://<your-username>.github.io/portfolio/` after a minute.

### Connect a custom domain
1. Buy a domain (Namecheap, GoDaddy, Hostinger, etc.).
2. **Netlify:** Site configuration → Domain management → *Add a domain*, then follow its DNS instructions (either switch nameservers to Netlify, or add the records it shows).
   **GitHub Pages:** Settings → Pages → *Custom domain*, then at your registrar add a `CNAME` record pointing `www` to `<your-username>.github.io` (and the four GitHub `A` records for the root domain).
3. Wait for DNS (minutes to a few hours). HTTPS is enabled automatically.
4. Update `og:url` in `index.html` to your new address.

## 5. Customising the look
- Colours and fonts: top of `css/style.css` (`--accent`, `--accent-2`, `--accent-3`).
- Remove a section you don't want: delete its `<section>` in `index.html`, or switch its feature off in `data.js` (`enabled: false`).

## Trust-building features included
Concept-project labels · Currently-building progress card · Weekly build log · First-3-clients offer with spots counter · Stats strip (hides zeros) · Free 48-hour mini-audit · "How I earn your trust" promises · Live online/offline reply-time indicator (IST) · Instant quote estimator · Honest skill-level ratings.
