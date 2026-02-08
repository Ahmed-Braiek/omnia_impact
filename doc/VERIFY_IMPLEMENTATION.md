# 🔍 Verification Guide - JSON DB + Image Upload Implementation

## Step-by-Step Verification

Follow these steps to verify that the full JSON database and image upload system is working correctly.

### ✅ Step 1: Check File Structure

Verify the following files exist:

```bash
# Database Layer
✓ /lib/db.ts                              (Database utility)
✓ /lib/types.ts                           (Type definitions with imageUrl/imageKey)

# API Endpoints
✓ /app/api/articles/route.ts              (GET all, POST create)
✓ /app/api/articles/[id]/route.ts         (GET, PATCH, DELETE)
✓ /app/api/articles/upload/route.ts       (POST upload, DELETE image)

# Services
✓ /services/articles-service.ts           (Real API service, not mock)

# Components
✓ /components/articles-screen.tsx         (Enhanced with image upload)

# Configuration
✓ .gitignore                              (Updated with db.json, public/articles/)

# Documentation
✓ JSONDB_IMPLEMENTATION.md
✓ IMAGE_UPLOAD_GUIDE.md
✓ COMPLETION_SUMMARY.md
✓ VERIFY_IMPLEMENTATION.md (this file)
```

### ✅ Step 2: Start the Application

```bash
npm run dev
```

You should see:
- Server starting on `http://localhost:3000`
- No errors in console
- Application loads successfully

### ✅ Step 3: Initialize Database

**Option A: Via API**
```bash
curl -X POST http://localhost:3000/api/seed
```

Expected response:
```json
{
  "message": "Database seeded successfully",
  "seed": {
    "families": 500,
    "visits": 1200,
    "articles": 23,
    "packs": 6,
    "volunteers": 15,
    "alerts": 12,
    "routes": 50,
    "aiDecisions": 500
  }
}
```

**Option B: Via UI**
- Navigate to app
- Look for a "Seed Database" button (if available in your UI)
- Click to initialize

### ✅ Step 4: Verify Database File

Check that `/data/db.json` was created:

```bash
# Check file exists
ls -la data/db.json

# Check file size (should be >1MB with seed data)
wc -c data/db.json

# View database structure
head -50 data/db.json | jq .
```

Expected structure:
```json
{
  "families": [...],
  "visits": [...],
  "routes": [...],
  "articles": [...],
  "packs": [...],
  "volunteers": [...],
  "alerts": [...],
  "aiDecisions": [...],
  "auditLogs": [...],
  "notifications": [...],
  "metadata": {
    "version": "1.0.0",
    "lastSeeded": "2026-02-08T...",
    "recordCounts": {...}
  }
}
```

### ✅ Step 5: Verify Article Endpoints

**Test GET all articles:**
```bash
curl http://localhost:3000/api/articles
```

Expected response (first article):
```json
{
  "data": [
    {
      "id": "...",
      "name": "Riz 5kg",
      "category": "nourriture",
      "description": "Sac de riz blanc 5kg",
      "stock": 150,
      "minStock": 50,
      "status": "actif",
      "price": 8.5,
      "unit": "sac",
      "imageUrl": null,
      "imageKey": null,
      "createdAt": "2026-...",
      "updatedAt": "2026-..."
    },
    ...
  ],
  "total": 23
}
```

**Test GET by ID:**
```bash
# Replace {article-id} with actual ID from above
curl http://localhost:3000/api/articles/{article-id}
```

### ✅ Step 6: Test Image Upload Functionality

#### In Browser:

1. **Navigate to Articles Section**
   - Click on "Gestion des Articles" in the navigation menu
   - You should see 23 articles from seed data

2. **Create Article with Image**
   - Click "Nouvel article" (New Article)
   - Click "Ajouter une image" (Add Image) button
   - Select an image file from your computer
   - Image preview should appear immediately
   - Fill out article form:
     - Nom: "Test Article"
     - Catégorie: "nourriture"
     - Unité: "boîte"
     - Stock: 10
     - Stock Min: 5
     - Prix: 5.50
     - Description: "Test description"
   - Click "Enregistrer" (Save)

3. **Verify Article Created**
   - Article should appear in the list
   - Image thumbnail should be visible in desktop table
   - Image should display full-size in mobile card view

4. **Verify Image File**
   - Check `/public/articles/` directory:
     ```bash
     ls -la public/articles/
     ```
   - Should see file: `{article-id}-{uuid}.jpg` (or other image format)

#### Via API:

```bash
# Upload image
curl -F "file=@/path/to/image.jpg" \
     -F "articleId=test-article-123" \
     http://localhost:3000/api/articles/upload

# Expected response:
{
  "imageUrl": "/articles/test-article-123-abc123.jpg",
  "imageKey": "test-article-123-abc123.jpg",
  "filename": "test-article-123-abc123.jpg"
}
```

### ✅ Step 7: Test Article CRUD Operations

#### Create (POST)
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Article",
    "category": "hygiène",
    "description": "Test description",
    "stock": 100,
    "minStock": 25,
    "price": 3.50,
    "unit": "bouteille"
  }'
```

Expected: Article created with new ID

#### Read (GET)
```bash
curl http://localhost:3000/api/articles/{id}
```

Expected: Article details returned

#### Update (PATCH)
```bash
curl -X PATCH http://localhost:3000/api/articles/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "stock": 50,
    "price": 4.00
  }'
```

Expected: Article updated, `updatedAt` changed

#### Delete (DELETE)
```bash
curl -X DELETE http://localhost:3000/api/articles/{id}
```

Expected: Article removed from database

### ✅ Step 8: Verify Data Persistence

1. **Create/Modify Data**
   - Create a new article via UI
   - Upload an image
   - Modify some existing articles

2. **Refresh Page**
   - Press F5 or Cmd+R to refresh
   - All data should reload from `/data/db.json`
   - Articles with images should display correctly

3. **Restart Server**
   - Stop server (Ctrl+C)
   - Start again (`npm run dev`)
   - Data should still be there
   - Images should still display

### ✅ Step 9: Verify UI Features

#### Desktop View
- [ ] Table displays articles with columns: Image, Name, Category, Stock, Price, Actions
- [ ] Image thumbnails are 40x40px
- [ ] Edit and Delete buttons work
- [ ] Search works
- [ ] Category filters work

#### Mobile View
- [ ] Cards display articles with full-width image at top
- [ ] Image height is ~160px
- [ ] Article details below image
- [ ] Edit and Delete buttons accessible
- [ ] Responsive layout works

#### Form Features
- [ ] Image upload button visible
- [ ] Image preview displays after upload
- [ ] Remove image button (✕) works
- [ ] Form validation works
- [ ] All fields save correctly

### ✅ Step 10: Check Database Structure in Code

Open `/lib/types.ts` and verify:

```typescript
export interface Article {
  id: string;
  name: string;
  category: 'nourriture' | 'hygiène' | 'bébé' | 'vêtements' | 'médical' | 'éducation' | 'autre';
  description: string;
  stock: number;
  minStock: number;
  status: 'actif' | 'inactif' | 'rupture';
  price?: number;
  unit: string;
  imageUrl?: string;        // ← Should be present
  imageKey?: string;        // ← Should be present
  createdAt: string;
  updatedAt: string;
}
```

## 🧪 Test Scenarios

### Scenario 1: Basic Create and Upload
```
1. Open "Gestion des Articles"
2. Click "Nouvel article"
3. Upload an image
4. Fill form (minimal: name, category, unit, stock, minStock)
5. Click Save
✓ Article appears in list with image
```

### Scenario 2: Edit with Image Replacement
```
1. Click Edit on an article
2. Upload a new image
3. Modify name
4. Click Save
✓ Article updated with new image and name
✓ Old image removed from disk
```

### Scenario 3: Search and Filter
```
1. In articles list
2. Type in search box (e.g., "Riz")
3. Click category filters
✓ Results update in real-time
✓ Images display for filtered articles
```

### Scenario 4: Data Persistence
```
1. Create new article with image
2. Refresh page (F5)
3. Article still appears
4. Image still displays
✓ Data loaded from /data/db.json
```

## 📊 Expected Test Results

| Test | Expected | Actual | Status |
|------|----------|--------|--------|
| Files exist | 4 main files + 3 docs | ✓ | ✓ |
| Database seeded | 500+ families, 23 articles | ? | - |
| GET /api/articles | Array of 23 articles | ? | - |
| Image upload | Returns imageUrl & imageKey | ? | - |
| Image file saved | File in /public/articles/ | ? | - |
| Create article | Article in DB with ID | ? | - |
| Update article | Fields changed, updatedAt updated | ? | - |
| Delete article | Article removed from DB | ? | - |
| UI renders | All screens show content | ? | - |
| Images display | Thumbnails (desktop) & full (mobile) | ? | - |
| Search works | Results filtered by name | ? | - |
| Filter works | Results filtered by category | ? | - |
| Data persists | Data after refresh | ? | - |

## 🔧 Troubleshooting

### Issue: Database file not created
**Solution:**
- Check `/data/` directory exists
- If not, create it: `mkdir -p data`
- Call seed endpoint again
- Check file permissions: `chmod 755 data/`

### Issue: Image upload fails
**Solution:**
- Check `/public/articles/` directory exists
- If not, create it: `mkdir -p public/articles`
- Check file permissions: `chmod 755 public/articles/`
- Verify image file is valid
- Check browser console for error message

### Issue: Articles don't persist after refresh
**Solution:**
- Check `/data/db.json` exists and is readable
- Check file is valid JSON: `jq . data/db.json`
- Check no console errors
- Check Next.js server logs

### Issue: Images don't display
**Solution:**
- Check `/public/articles/` directory and files exist
- Check imageUrl in database: `jq '.articles[0].imageUrl' data/db.json`
- Try accessing image directly: `http://localhost:3000/articles/{filename}`
- Clear browser cache (Ctrl+Shift+Delete)

## ✅ Sign-Off Checklist

When all tests pass, mark complete:

- [ ] Files structure verified
- [ ] Application starts without errors
- [ ] Database seeded successfully
- [ ] `/data/db.json` created with proper structure
- [ ] API endpoints responding correctly
- [ ] Image upload working
- [ ] Image file saved to `/public/articles/`
- [ ] Article CRUD operations work
- [ ] UI displays articles correctly
- [ ] Search and filter work
- [ ] Images display in UI
- [ ] Data persists after refresh
- [ ] Documentation reviewed
- [ ] No console errors
- [ ] Ready for deployment

## 📞 Support

If tests fail, check:
1. Browser console for error messages
2. Server console for API errors
3. File permissions on `/data/` and `/public/articles/`
4. JSON syntax in `/data/db.json`
5. Image format and size
6. Network requests in DevTools

---

**Verification Status**: Ready to test
**Expected Result**: ✅ All tests pass
**Success Criteria**: All items in checklist completed

Good luck! 🚀
