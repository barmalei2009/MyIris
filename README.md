# 🌸 FarmHillGarden — Multi-Page Iris Catalog & Shop

A beautiful, fully responsive iris garden website with integrated shop catalog built for GitHub Pages.  
Pure HTML + CSS + vanilla JavaScript. Zero dependencies. No build step required.

---

## 📁 File Structure

```
MyIris/
├── index.html                 ← Home page (hero, stats, shop preview)
├── logo.png                   ← Site logo/favicon
├── hero.png                   ← Hero background image
├── products.json              ← Iris inventory data
├── pages/
│   ├── about-us.html         ← About the garden
│   ├── events.html           ← Events and shows
│   ├── gallery.html          ← Gallery and photography
│   ├── about-iris.html       ← Iris flower information
│   ├── resources.html        ← Links and resources
│   └── shop.html             ← Full shop with search/filters
└── README.md                  ← This file
```

---

## 🚀 Quick Start (GitHub Pages)

1. **Repository**: This site is deployed to GitHub Pages from `barmalei2009/MyIris`
2. **Domain**: Live at `https://farmhillgarden.org` (custom domain configured)
3. **Deployment**: Automatic on every commit to main branch
4. **Files**: All HTML, CSS, and data are in the repository root or `/pages` directory

---

## ✨ Site Features

### Pages
- **Home** (`index.html`) — Hero section, garden stats, shop preview
- **About Us** (`pages/about-us.html`) — Garden story and values
- **Events** (`pages/events.html`) — Shows, tours, gatherings
- **Gallery** (`pages/gallery.html`) — Photography and displays
- **About Iris** (`pages/about-iris.html`) — Iris flower info
- **Resources** (`pages/resources.html`) — Links and guides
- **Shop** (`pages/shop.html`) — Full iris inventory with filters

### Shop Features
- 📊 **Full Inventory**: 200+ iris varieties with pricing
- 🔍 **Search**: By name, type, hybridizer, color
- 🎯 **Filters**: Type (TB, IB, SDB) and color family
- 💳 **Stock Display**: Real-time inventory status
- 📱 **Responsive**: Mobile-friendly on all devices
- ⚡ **Fast**: No backend required, pure static files

### Design
- 🎨 **Professional Typography**: Playfair Display, Cormorant Garamond, Jost fonts
- 🌳 **Garden Color Scheme**: Deep green, gold accents
- ✨ **Responsive**: Adapts to all screen sizes
- 🎯 **Consistent Branding**: Logo and styling across all pages

---

## ✏️ Customizing FarmHillGarden

### 1. Update Shop Information

Edit `products.json` to manage iris inventory. Each product supports:

```json
{
  "id": 1,
  "name": "Iris Variety Name",
  "type": "Tall Bearded",
  "color": "Purple",
  "colorFamily": "purple",
  "height": "36 in",
  "bloomTime": "Mid",
  "year": 2024,
  "hybridizer": "Hybridizer Name",
  "price": 12.00,
  "stock": 10,
  "description": "Description of the iris...",
  "awards": ["Award Name"],
  "fragrance": "Sweet",
  "image": "images/iris-name.jpg",
  "featured": true
}
```

**Key Fields**:
- `type`: TB, IB, SDB, MTB, AB, BB, LA, JI, etc.
- `colorFamily`: purple, blue, white, pink, yellow, red, bicolor
- `price`: Price per rhizome (USD)
- `stock`: 0 = sold out, >5 = well stocked
- `featured`: Shows in home page preview

### 2. Update Text Content

Edit HTML files directly:
- `index.html` — Hero title, stats labels
- `pages/about-us.html` — Garden story, values
- `pages/events.html` — Event listings
- `pages/about-iris.html` — Iris information
- `pages/resources.html` — Resource links
- `pages/shop.html` — Shop intro text

### 3. Update Navigation

All pages have a consistent navigation bar in the `<nav>` section. Links auto-work thanks to relative paths:
- `index.html` links to `pages/*.html`
- `pages/*.html` link to `../index.html` and sibling pages

### 4. Update Branding

- **Logo**: Replace `logo.png` (keeps proportions)
- **Hero Image**: Replace `hero.png` (desktop background)
- **Colors**: Edit CSS variables in `<style>` sections:
  ```css
  --garden-deep: #2d4a2b;
  --garden-mid: #3d6b39;
  --gold: #c9a84c;
  ```

### 5. Update Footer

Edit the `<footer>` text in:
- `index.html`
- Each `pages/*.html`

Currently: `© 2026 FarmHillGarden · Irises and More`

---

## 🛒 Shop Customization

### Add New Iris Type Filter

1. Add `"type": "New Type"` in `products.json` for products
2. Edit `pages/shop.html` to add option to filter dropdown:
   ```html
   <option value="New Type">New Type</option>
   ```

### Add New Color Filter

1. Add `"colorFamily": "new-color"` in `products.json`
2. Edit `pages/shop.html` to add option:
   ```html
   <option value="New Color">New Color</option>
   ```

### Modify Shop Layout

The shop uses a responsive grid:
```css
grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
```

Change `300px` to adjust card width, or modify `gap: 32px` for spacing.

---

## 📸 Images

Currently no product images are stored in the repo. To add:
1. Create `images/` folder in root
2. Add iris JPEG/PNG files
3. Update `"image"` paths in `products.json` to `"images/filename.jpg"`

---

## 🔄 Deployment & Updates

### GitHub Pages
- **Auto-Deploy**: Changes to `main` branch auto-publish in 1-2 minutes
- **Custom Domain**: Currently configured to `farmhillgarden.org`
- **Files Needed**: `index.html`, `pages/*.html`, `products.json`, `logo.png`, `hero.png`

### Quick Deploy
1. Edit files locally
2. Commit: `git add -A && git commit -m "Update shop inventory"`
3. Push: `git push origin main`
4. Wait 1-2 minutes for GitHub Pages to rebuild

---

## 🎨 Design System

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Cormorant Garamond (content)
- **UI**: Jost (navigation, labels)

### Colors
```
Garden Deep:  #2d4a2b (dark green, headers)
Garden Mid:   #3d6b39 (medium green, accents)
Garden Light: #5a8e57 (light green)
Garden Pale:  #d4e8d2 (very light green)
Gold:         #c9a84c (accents, highlights)
Cream:        #faf7f2 (background)
White:        #ffffff (text backgrounds)
Charcoal:     #2a3a2a (text)
```

---

## 📱 Mobile & Responsive

All pages are fully responsive using:
- CSS Grid for layouts
- `clamp()` for fluid typography
- Media queries for mobile optimization
- Touch-friendly navigation

Tested on:
- ✅ Chrome (desktop & mobile)
- ✅ Firefox (desktop & mobile)
- ✅ Safari (desktop & iOS)
- ✅ Edge (desktop & mobile)

---

## 🔐 Security & Privacy

- **Static Site**: No server, no database, no login
- **No Tracking**: No analytics by default (can add manually)
- **Secure**: HTTPS via GitHub Pages
- **User Data**: No collection or storage

---

## 📊 SEO & Meta

- **Title**: "FarmHillGarden | Irises and More"
- **Description**: "Explore beautiful irises, cacti, succulents"
- **Keywords**: iris, garden, catalog, shop
- **Favicon**: logo.png

---

## 🚀 Advanced Features

### Add Pagination
Modify `pages/shop.html` to show 12 products per page:
```javascript
CONFIG.perPage = 12;  // Show 12 items per page
```

### Add Analytics
Insert tracking code in `<head>`:
```html
<script async defer src="https://plausible.io/js/script.js" data-domain="farmhillgarden.org"></script>
```

### Add Email Subscriptions
Embed a form service like Formspree or Mailchimp in footer

### Add Gallery Images
Create image thumbnails gallery in `pages/gallery.html` with lightbox

---

## 🐛 Troubleshooting

**Shop not showing products**
- Check `products.json` exists and is valid JSON
- Verify file path in HTML matches actual location

**Images not displaying**
- Check image paths are relative: `logo.png`, `../logo.png`
- Verify files exist in repository

**Site not updating**
- Wait 1-2 minutes after push (GitHub Pages rebuild time)
- Hard refresh browser: `Cmd+Shift+R` (or `Ctrl+Shift+R`)
- Check commit was successfully pushed: `git log`

**Navigation broken**
- Verify relative paths: root uses no prefix, `/pages` uses `../`
- Check filenames match exactly (case-sensitive)

---

## 📚 Resources

- [GitHub Pages Docs](https://pages.github.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Variables Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [AIS Iris Wiki](https://wiki.irises.org/) — Iris information

---

## 📄 License & Attribution

Free to use and modify for personal and commercial purposes.  
Built for FarmHillGarden · Irises and More

---

**Last Updated**: December 30, 2026  
**Version**: 2.0 (Multi-page with separate shop)  
**Status**: ✅ Live at https://farmhillgarden.org
