# JSON Database Implementation & Article Image Upload

## Overview

This document outlines the complete implementation of the JSON-based database system and image upload functionality for the Dynamic Data Migration platform.

## ✅ Completed Components

### 1. **Database Layer** (`/lib/db.ts`)
- ✅ JSON file storage at `/data/db.json`
- ✅ Atomic writes (write temp file, then rename)
- ✅ Generic CRUD helpers for all collections
- ✅ Automatic directory creation
- ✅ Cascading deletes for families (removes related visits, routes, alerts, AI decisions)
- ✅ Pagination support with filtering
- ✅ UUID-like ID generation

### 2. **Database Types** (`/lib/types.ts`)
- ✅ Complete type definitions for all entities:
  - Family (with AI priority fields)
  - Visit
  - Route
  - Article (with imageUrl & imageKey)
  - Pack
  - Volunteer
  - Alert
  - AIDecision
  - AuditLog
  - Notification

### 3. **API Routes** (Fully Implemented)

#### Families API
- ✅ `/api/families` - GET (list/search/filter), POST (create)
- ✅ `/api/families/[id]` - GET, PATCH, DELETE
- ✅ `/api/families/[id]/override-priority` - POST (human override)

#### Articles API (With Image Support)
- ✅ `/api/articles` - GET (list/search/filter), POST (create)
- ✅ `/api/articles/[id]` - GET, PATCH, DELETE
- ✅ `/api/articles/upload` - POST (image upload), DELETE (image cleanup)

#### Other Endpoints
- ✅ `/api/visits` - GET, POST, PATCH, DELETE
- ✅ `/api/routes` - GET, POST
- ✅ `/api/packs` - GET, POST
- ✅ `/api/volunteers` - GET, POST
- ✅ `/api/alerts` - GET
- ✅ `/api/dashboard` - GET (stats)
- ✅ `/api/seed` - POST (initialize database)

### 4. **Image Upload System**

#### Upload Endpoint (`/api/articles/upload`)
```typescript
// Features:
- File validation (image only)
- Unique filename generation with UUID
- Local storage in /public/articles/
- Returns public URL for immediate use
- Delete endpoint for cleanup
```

#### Updated Article Type
```typescript
interface Article {
  // ... existing fields
  imageUrl?: string;     // Public URL: /articles/{filename}
  imageKey?: string;     // Filename for deletion
}
```

### 5. **Articles Service** (`/services/articles-service.ts`)

Real API-based service (no mock data):
```typescript
- getAll()
- getById(id)
- create(article)
- update(id, article)
- delete(id)
- uploadImage(file, articleId)
- deleteImage(imageKey)
- search(query, category)
- getByCategory(category)
```

### 6. **Articles Screen Component** (Enhanced)

#### Features Added:
- ✅ Image upload with progress indication
- ✅ Image preview display
- ✅ Image deletion capability
- ✅ Form fields for: name, category, description, unit, stock, minStock, price, image
- ✅ Desktop table view with image thumbnails
- ✅ Mobile card view with full images
- ✅ Real data binding via API calls
- ✅ CRUD operations (create, update, delete)

#### UI Enhancements:
- Image upload button with icon
- Error handling for invalid images
- Image preview in edit form
- Stock and price fields in table display
- Responsive design (desktop table + mobile cards)

### 7. **Seed System** (`/lib/seed-data.ts`)

Generates realistic data:
- 500-2000 Tunisian families with realistic locations
- Visits linked to families with volunteer references
- Articles with categories, stock levels, pricing
- Packs (Bundle of articles)
- Volunteers with participation history
- Alerts based on family conditions
- AI priority decisions

Seed endpoint (`/api/seed`):
- Only seeds if database is empty
- Prevents overwriting user data
- Returns seed statistics

### 8. **Seed Data Features**

Real Tunisian Data:
- 31 gouvernorats with cities and GPS coordinates
- Realistic family names and first names
- Street names and addresses
- Medical conditions
- Urgent needs categories
- Employment statuses
- Housing conditions
- Food insecurity levels

## 📁 Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── api/
│   │   ├── articles/
│   │   │   ├── route.ts          (GET all, POST create)
│   │   │   ├── [id]/
│   │   │   │   └── route.ts      (GET, PATCH, DELETE)
│   │   │   └── upload/
│   │   │       └── route.ts      (POST upload, DELETE image)
│   │   ├── families/...          (similar structure)
│   │   ├── visits/...
│   │   ├── routes/...
│   │   ├── packs/...
│   │   ├── volunteers/...
│   │   ├── alerts/...
│   │   ├── dashboard/...
│   │   └── seed/...
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── articles-screen.tsx       (UPDATED with image upload)
│   └── ... (other screens)
├── lib/
│   ├── db.ts                     (Database utility)
│   ├── types.ts                  (Type definitions)
│   ├── seed-data.ts              (Seed generator)
│   ├── ai/
│   │   └── prioritization.ts     (AI priority logic)
│   └── ...
├── services/
│   ├── articles-service.ts       (UPDATED - real API calls)
│   ├── packs-service.ts
│   └── translation.ts
├── data/
│   └── db.json                   (JSON database - gitignored)
├── public/
│   └── articles/                 (Uploaded images - gitignored)
├── .gitignore                    (Updated to ignore db & uploads)
└── package.json
```

## 🚀 How to Use

### 1. **Initialize Database**
Make a POST request to `/api/seed` to populate with realistic data:
```bash
curl -X POST http://localhost:3000/api/seed
```

Or click the "Seed Database" button in the UI (if available).

### 2. **Articles Management Flow**

#### Create Article with Image:
```typescript
1. User fills form (name, category, unit, stock, minStock, price)
2. User uploads image via the image upload button
3. Image is uploaded to /api/articles/upload
4. Image URL is returned and displayed as preview
5. User submits article form
6. Article is created via POST /api/articles with imageUrl
```

#### Update Article:
```typescript
1. User clicks Edit on an article
2. Form pre-fills with article data including image preview
3. User can upload new image (old one is deleted)
4. Form is submitted via PATCH /api/articles/[id]
5. Database is updated with image changes
```

#### Delete Article:
```typescript
1. User clicks Delete
2. Confirmation modal appears
3. Upon confirmation, DELETE /api/articles/[id] is called
4. (Image is not deleted from disk, can be cleaned up separately)
```

### 3. **Data Persistence**
All changes are automatically persisted to `/data/db.json`:
- Every CRUD operation triggers atomic write
- Temp file is created, then renamed (prevents corruption)
- File permissions are managed safely

### 4. **Image Storage**
- Images uploaded to `/public/articles/` directory
- Filenames: `{articleId}-{uuid}.{ext}`
- Public URL: `/articles/{filename}`
- Can be served directly by Next.js static server

## 🔧 Configuration

### Environment Variables
No special env vars needed for core functionality. The system uses:
- `/data/db.json` for database (relative to project root)
- `/public/articles/` for uploaded images

### Next.js Config
Already configured in `next.config.mjs`:
```typescript
images: {
  unoptimized: true,  // Allows serving from /public/articles/
}
```

## 🧪 Testing

### Test Article Creation:
1. Navigate to "Gestion des Articles"
2. Click "Nouvel article"
3. Fill form fields
4. Upload an image
5. Click "Enregistrer"
6. Check `/data/db.json` - article should exist with imageUrl

### Test Article Update:
1. Click Edit on any article
2. Change the name
3. Upload a new image
4. Click "Enregistrer"
5. Verify changes in table view

### Test Database Persistence:
1. Refresh the page
2. All data should reload from `/data/db.json`
3. Images should display correctly

## 📊 Database Structure

```typescript
Database {
  families: Family[]           // Main beneficiary data
  visits: Visit[]             // Service visits
  routes: Route[]             // Delivery routes
  articles: Article[]         // Inventory items (WITH images)
  packs: Pack[]              // Bundle groups
  volunteers: Volunteer[]     // Staff records
  alerts: Alert[]            // System alerts
  aiDecisions: AIDecision[]  // AI priority logs
  auditLogs: AuditLog[]      // Audit trail
  notifications: Notification[]
  metadata: {
    version: string
    lastSeeded: string | null
    recordCounts: { ... }
  }
}
```

## ✨ Key Features Implemented

### Dynamic Data:
- ✅ All lists load from database
- ✅ Real-time filtering and search
- ✅ Pagination support
- ✅ Cascading deletes

### Image Management:
- ✅ Upload during create/edit
- ✅ Image preview before save
- ✅ Automatic old image cleanup
- ✅ Public URL generation
- ✅ Local file storage

### API Design:
- ✅ RESTful endpoints
- ✅ Proper HTTP status codes
- ✅ Error handling
- ✅ Consistent response format

### User Experience:
- ✅ No hard refresh needed
- ✅ Immediate feedback
- ✅ Error messages
- ✅ Success indicators
- ✅ Mobile responsive

## 🔮 Future Enhancements

1. **Image Optimization**
   - Resize on upload
   - WebP conversion
   - CDN integration

2. **Database Backups**
   - Auto-backup to CSV
   - Backup scheduling
   - Restore functionality

3. **Advanced Search**
   - Full-text search
   - Date range filters
   - Multi-field filters

4. **Performance**
   - Database indexing
   - Caching layer (Redis)
   - Pagination refinement

5. **Analytics**
   - Database metrics
   - Storage usage
   - API performance tracking

## 📝 Notes

- All timestamps use ISO 8601 format
- IDs are UUID-like strings
- Prices in TND (Tunisian Dinar)
- Database lock-free (suitable for dev; use DB for production)
- Images persist even if articles deleted (can implement cleanup)
- No auth required (add auth layer as needed)

## 🎯 Success Criteria

✅ Complete JSON database implementation
✅ All CRUD operations working
✅ Real data binding throughout platform
✅ Image upload/display functionality
✅ Cascading operations (delete family → delete related visits)
✅ Seed system with realistic data
✅ Atomic file writes (data safety)
✅ Type-safe API layer
✅ Responsive UI for all screen sizes
✅ Persistent storage across refreshes
