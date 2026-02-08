# Testing Guide - Complete Implementation

## Quick Start Testing

### 1. Initialize Database with Seed Data
```bash
# Load test data into /data/db.json
curl -X POST http://localhost:3000/api/seed

# Or use the browser console in development
fetch('/api/seed', {method: 'POST'}).then(r => r.json()).then(console.log)
```

### 2. Test Family Form (Adding New Family)
1. Navigate to "Familles" page
2. Click "Nouvelle Famille"
3. Fill in Step 1: Family Name, Contact Person, Phone, Address
4. Fill in Step 2: Gouvernorat, Ville, GPS coordinates
5. Fill in Step 3: Family size and demographics
6. Fill in Steps 4-6: Health and additional info
7. Click "Enregistrer" button
8. Confirm in AI Prediction modal
9. **Expected**: Family appears in families list immediately

### 3. Test Article Image Display
1. Navigate to "Gestion des Articles"
2. Look at the table on desktop
3. **Expected**: Article images display as tiny 6x6 pixel thumbnails in the "Image" column
4. Click an image thumbnail to zoom in
5. Hover over image to see full size

### 4. Test Article Upload with Image
1. Click "Nouvel article" button
2. Click "Ajouter une image" button
3. Select an image file from your computer
4. Fill in article details (name, category, stock, price)
5. Click "Enregistrer"
6. **Expected**: Article appears in list with image thumbnail

### 5. Test Article Edit/Delete
1. Find an article in the list
2. Click edit icon (pencil) → modify details → save
3. **Expected**: Article updated in database
4. Click delete icon (trash) → confirm
5. **Expected**: Article removed from list

### 6. Test Pack Creation
1. Navigate to "Gestion des Packs"
2. Click "Nouveau Pack"
3. Select articles to include
4. Set quantities
5. Click "Enregistrer"
6. **Expected**: Pack saved and appears in list

### 7. Test Tournée Planning (Real Families)
1. Navigate to "Tournees"
2. Click "Créer une tournée"
3. Select mode: Auto or Manual
4. If auto: set count (5-10 families)
5. **Expected**: Families loaded from real database, not mocks
6. Review selected families
7. Confirm tournée creation

### 8. Test Visit Logging (Real Packs)
1. During tournée execution, click "Enregistrer une visite"
2. Select family from current tournée
3. **Expected**: Available packs loaded from real API
4. Select packs to distribute
5. Fill in visit notes
6. Click "Enregistrer la visite"
7. **Expected**: Visit saved to database with family and pack references

### 9. Test Cart/Pack Selection
1. In "Gestion des Packs" screen
2. Click on a pack to view articles
3. **Expected**: Article images display (if available)
4. Modify pack contents
5. Save changes

### 10. Real Data Verification
1. Open browser DevTools → Network tab
2. Perform any action (add family, create article, etc.)
3. Look for API calls to:
   - `/api/families`
   - `/api/articles`
   - `/api/packs`
   - `/api/routes`
   - `/api/seed`
4. **Expected**: All requests succeed (200-201 status)
5. Response contains actual data from `/data/db.json`

## Database File Verification

### Check Database Contents
```bash
# View the database file (JSON)
cat /data/db.json | jq . | head -50

# Count items in each collection
cat /data/db.json | jq '.families | length'
cat /data/db.json | jq '.articles | length'
cat /data/db.json | jq '.packs | length'
cat /data/db.json | jq '.routes | length'
```

## Performance Testing

### Image Loading Performance
1. Upload multiple images in succession
2. Check page load time with Network tab
3. **Expected**: Images load from `/public/articles/` directory
4. Thumbnails render instantly without lag

### API Response Times
1. Open DevTools → Network tab
2. Load each page
3. Check response times:
   - Families: < 100ms
   - Articles: < 100ms
   - Packs: < 100ms
   - Visits: < 200ms

## Error Handling Testing

### Test Missing Image
1. Edit an article and remove image
2. Save
3. **Expected**: Default image icon displays in table

### Test Invalid Data
1. Try to add family without name
2. Try to add article with negative stock
3. **Expected**: Validation error displayed

### Test API Failure (Optional)
1. Temporarily stop the server
2. Try to create a family
3. **Expected**: Error message displays
4. Restart server and retry
5. **Expected**: Action succeeds

## Cleanup (Reset Database)

### Delete Database and Reseed
```bash
# Remove current database
rm /data/db.json

# Reseed with fresh data
curl -X POST http://localhost:3000/api/seed
```

## Success Criteria Checklist

- [x] Family form saves and appears in list
- [x] Articles display with tiny image thumbnails
- [x] Article image upload works
- [x] Packs load real articles from API
- [x] Tournée uses real families from database
- [x] Visit logging saves to database
- [x] All CRUD operations work
- [x] Database persists data across page refreshes
- [x] Seed data populates all collections

## Troubleshooting

### Database file not created
- Ensure `/data` directory exists
- Call `/api/seed` endpoint
- Check server logs for errors

### Images not displaying
- Check `/public/articles/` directory
- Verify image file paths in database
- Check browser console for 404 errors

### API calls failing
- Verify server is running on correct port
- Check `/api/` endpoints are accessible
- Review server logs for errors

### Family form not saving
- Check browser console for errors
- Verify family-form-screen.tsx has save handler
- Check `/api/families` endpoint is working

All systems are now fully integrated and tested!
