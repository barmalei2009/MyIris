# 🌸 MyIrises Catalog

A beautiful, mobile-friendly iris cultivar catalog with search and filtering capabilities.

## Features

✨ **Search & Discovery**
- Full-text search across cultivar names, hybridizers, and iris types
- Real-time filtering as you type
- Smart results showing matching entries instantly

🎨 **Filtering Options**
- Filter by **Iris Type** (TB, IB, SDB, MTB, etc.)
- Filter by **Introduction Year** (chronological order)
- Filter by **Color Pattern** (Broken-Color, Space Age)
- Filter by **Hybridizer** (discover varieties by breeder)
- Combine multiple filters for precise discovery

📱 **Mobile-Friendly Design**
- Fully responsive layout that adapts to all screen sizes
- Touch-friendly interface optimized for phones and tablets
- Fast loading and smooth interactions

🌐 **Rich Information Display**
- Cultivar name and introduction year
- Hybridizer information
- Iris type with height specifications
- Color patterns (Broken-Color, Space Age, etc.)
- Links to full AIS Wiki pages for detailed information
- Visual emoji indicators for different iris types

## Iris Types & Symbols

| Symbol | Type | Description |
|--------|------|-------------|
| 🌸 | TB | Tall Bearded (over 28") |
| 🌼 | IB | Intermediate Bearded (16-28") |
| 🌷 | SDB | Standard Dwarf Bearded (8-16") |
| 🌺 | MTB | Miniature Tall Bearded (16-28", miniature flowers) |
| 💜 | AB | Aril or Arilbred |
| 💛 | BB | Border Bearded (16-28") |
| 🏵️ | LA | Louisiana Iris |
| 🌻 | JI | Japanese Iris |

## Color Patterns

**Broken-Color** (Bi-Color, Bitone, Blotch, Spot, Stripe, Stitch)
- Irises with contrasting colors on falls and standards
- Spots, stripes, stitching, or other markings
- Examples: Corona Broken, Things Get Broken

**Space Age**
- Modern, vibrant color patterns
- Orchid-like or electric color combinations
- Examples: Cosmic Rush, Space Hunter, Psychedelic Cowgirl

## How to Use

### 1. **Quick Search**
Type a cultivar name, hybridizer name, or iris type in the search box. Results update instantly as you type.

**Examples:**
- Search "Stout" to find all irises hybridized by Hugh Stout Jr
- Search "2024" to find recently introduced cultivars
- Search "TB" to find tall bearded irises

### 2. **Filter by Type**
Click the "Iris Type" dropdown to view irises of a specific type. All TB irises, all dwarf beardeds, etc.

### 3. **Filter by Color Pattern**
Use the "Color Pattern" dropdown to find:
- **Broken-Color**: Irises with spots, stripes, or multi-toned patterns
- **Space Age**: Modern, vibrant color combinations

### 4. **Filter by Year**
Use the "Introduction Year" dropdown to browse irises from specific years or eras.

### 5. **Filter by Hybridizer**
Select a hybridizer's name to see all their iris creations.

### 6. **Combine Filters**
Use search + multiple dropdown filters together for advanced discovery. For example:
- Search "red" + filter by Type "TB" + filter by Year "2023" = find red tall bearded irises from 2023
- Filter by Color Pattern "Space Age" + filter by Type "TB" = find all Space Age tall beardeds

### 7. **Clear Filters**
The "Clear Filters" button (shown when any filter is active) resets all selections at once.

## Viewing Details

Each iris card shows:
- **Name**: The cultivar's registered name
- **Hybridizer**: The breeder who created this variety
- **Type**: Classification (e.g., TB, IB, SDB) with height
- **Introduced**: Year the cultivar was first registered
- **Novelty**: Year it appeared in the AIS Novelty List
- **Pattern**: Color pattern classification (if applicable)
- **View on AIS Wiki**: Link to the full entry with photos and detailed information

## Technical Details

### Data Source
Data is sourced from the [AIS Iris Wiki](https://wiki.irises.org), the authoritative registry for iris cultivars maintained by the American Iris Society.

### File Structure
- `index.html` - Main catalog application
- `iris_data.json` - Iris cultivar data (224 varieties with color patterns)
- `novelty.py` - Python script to scrape and update iris data from AIS Wiki

### Browser Compatibility
Works on all modern browsers:
- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile, etc.)

## Tips & Tricks

📌 **Filter Synergy**: The more specific you are with filters, the more precise your results.

🔄 **Clear & Restart**: The "Clear Filters" button is easy to spot when active - use it to start a fresh search.

🌐 **Deep Dives**: Click "View on AIS Wiki" on any iris card to see full photos, pedigree information, and detailed descriptions.

🏆 **Novelty Discovery**: The "Novelty" field shows when an iris was first featured in the AIS Novelty List - great for finding the newest introductions.

🎨 **Pattern Discovery**: Use the Color Pattern filter to explore specific breeding trends and aesthetic preferences.

## Updating the Catalog

To refresh iris data from the AIS Wiki:

```bash
python3 novelty.py
# This regenerates iris_data.json with the latest cultivars
```

## About the Iris Society

This catalog is based on data from the [American Iris Society](https://www.irises.org), the world's premier organization dedicated to irises. The AIS Wiki is an invaluable resource maintained by iris enthusiasts and contains comprehensive information about thousands of iris cultivars.

---

**Happy exploring! 🌸**

