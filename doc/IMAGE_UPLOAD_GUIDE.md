# Article Image Upload - Quick Start Guide

## 🖼️ Features

The **Gestion des Articles** (Articles Management) screen now includes:

- ✅ **Image Upload** - Upload article images during creation or edit
- ✅ **Image Preview** - See uploaded image before saving
- ✅ **Image Management** - Replace or remove images
- ✅ **Responsive Display** - Images shown in desktop tables and mobile cards
- ✅ **Persistent Storage** - Images saved to local `/public/articles/` directory
- ✅ **Real Database** - Article data stored in JSON DB with references to images

## 📖 Usage Guide

### Creating an Article with Image

1. **Navigate to Articles Section**
   - Click on "Gestion des Articles" in the navigation

2. **Click "Nouvel article"** (New Article)
   - The create form will appear

3. **Upload Image** (Optional but recommended)
   - Click the "Ajouter une image" (Add Image) button
   - Select an image file from your computer
   - The image preview will appear immediately
   - To remove: click the ✕ button next to the preview

4. **Fill Article Details**
   - **Nom** (Name): Name of the article
   - **Catégorie** (Category): Choose from list
     - Nourriture (Food)
     - Hygiène (Hygiene)
     - Bébé (Baby)
     - Vêtements (Clothing)
     - Médical (Medical)
     - Éducation (Education)
     - Autre (Other)
   - **Unité** (Unit): sac, bouteille, boîte, pièce, etc.
   - **Stock**: Current quantity
   - **Stock Min**: Minimum threshold
   - **Prix (TND)**: Price in Tunisian Dinar
   - **Description**: Details about the article

5. **Save**
   - Click "Enregistrer" (Save)
   - Article is created in database with image URL

### Editing an Article

1. **Click Edit** on the article (pencil icon)
2. **Update Image** (Optional)
   - Click "Ajouter une image" to upload a new image
   - Previous image will be automatically removed
   - Click ✕ to remove current image without replacing
3. **Update Other Fields** as needed
4. **Save** by clicking "Enregistrer"

### Deleting an Article

1. **Click Delete** (trash icon)
2. **Confirm** deletion in the modal
3. Article is removed from database
   - *(Image file remains in storage; can be manually cleaned up)*

## 🖥️ Display

### Desktop View (Table)
- Image thumbnail (small preview)
- Article name
- Category
- Stock quantity with unit
- Price
- Edit/Delete buttons

### Mobile View (Cards)
- Full-width image at top
- Article name and category
- Stock and price info
- Description
- Edit/Delete buttons below

## 📸 Image Requirements

- **Format**: PNG, JPG, JPEG, GIF, WebP, AVIF
- **Size**: Recommended max 5MB (system has no hard limit)
- **Aspect Ratio**: Any (will be displayed as-is)
- **Resolution**: Recommended 400x400px minimum for good display

## 💾 Storage Details

### Database
- Article records stored in `/data/db.json`
- Contains: `id`, `name`, `category`, `stock`, `minStock`, `price`, `imageUrl`, `imageKey`, etc.

### Images
- Stored in `/public/articles/` directory
- Filename format: `{articleId}-{uuid}.{ext}`
- Example: `62c2d1a5-abc123-def456.jpg`
- Publicly accessible URL: `/articles/{filename}`

### Automatic Cleanup
- When uploading a new image: old image is automatically deleted
- When deleting article: image is NOT automatically deleted (can cause orphaned files)
- Manual cleanup: Delete unwanted files from `/public/articles/`

## 🔍 Search & Filter

Use the search bar to filter articles:
- **Search by name**: Type article name
- **Filter by category**: Click category buttons at the top
  - "Tous" = All articles
  - Category name = Show only that category

The search is real-time and updates the list as you type.

## ✨ Tips & Tricks

1. **Batch Operations**: Currently not available; requires individual create/edit
2. **Image Optimization**: Consider resizing images before upload for faster loading
3. **Naming**: Use clear article names for easy search
4. **Stock Alerts**: Set a reasonable "Stock Min" to get alerts when running low
5. **Pricing**: Always enter price in TND (Tunisian Dinar)

## 🐛 Troubleshooting

### Image Won't Upload
- Check file is a valid image format
- Verify file size (try reducing if very large)
- Check browser console for error messages

### Image Shows as Broken
- Verify `/public/articles/` directory exists
- Check image filename in database matches file in directory
- Try re-uploading the image

### Changes Not Persisting
- Verify `/data/db.json` is writable
- Check for error messages in browser console
- Refresh page to reload data

### Image Preview Not Showing
- May take a moment to display after upload
- Try refreshing the page
- Check browser cache (Ctrl+Shift+Delete)

## 🚀 Best Practices

1. **Always Review Before Save**
   - Check article details
   - Verify image preview
   - Confirm all fields filled

2. **Use Clear Names**
   - Include size/quantity in name if relevant
   - e.g., "Riz 5kg" instead of just "Riz"

3. **Maintain Stock Levels**
   - Keep stock information updated
   - Update minStock based on usage patterns

4. **Image Quality**
   - Use clear, well-lit product images
   - Avoid blurry or dark images
   - Consider consistent background

5. **Regular Backups**
   - Periodically backup `/data/db.json`
   - Backup `/public/articles/` directory
   - Consider exporting CSV for records

## 📊 Analytics

View all articles with their images:
- **Desktop**: Table view with thumbnails
- **Mobile**: Card view with full images
- **Stats**: "X articles | Y affichés" shows total vs filtered

## 🔒 Security Notes

- No authentication required (add if needed)
- No virus scanning on uploads (add if handling public uploads)
- Images are publicly accessible via URL
- Database is not encrypted (add encryption for sensitive data)

## 📝 API Details

For developers using the API:

```typescript
// Upload image
POST /api/articles/upload
FormData: { file: File, articleId: string }
Response: { imageUrl: string, imageKey: string }

// Create article with image
POST /api/articles
Body: {
  name: string,
  category: string,
  description: string,
  unit: string,
  stock: number,
  minStock: number,
  price?: number,
  imageUrl?: string,  // from upload endpoint
  imageKey?: string   // from upload endpoint
}

// Delete image
DELETE /api/articles/upload?imageKey={imageKey}
```

## 🎯 Next Steps

1. Try creating an article with an image
2. Edit it to upload a different image
3. Search and filter articles
4. Delete test articles
5. Verify data persists after page refresh

---

**Questions?** Check the `/data/db.json` file to see stored article records with their imageUrl values.
