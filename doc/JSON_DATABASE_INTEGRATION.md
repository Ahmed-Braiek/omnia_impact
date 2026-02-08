# JSON Database Integration Guide

## Overview

This document details the complete integration of the JSON database system with all major screens and features of the application. All data is now persisted in `/data/db.json` with proper API endpoints and service layers.

## Architecture

### Data Layer
- **Database**: `/lib/db.ts` - Atomic file I/O with temp files
- **Types**: `/lib/types.ts` - TypeScript interfaces for all entities
- **Seed Data**: `/lib/seed-data.ts` - Initial database population

### API Layer
- **Articles**: `/app/api/articles/[id]/route.ts` - CRUD operations with image upload
- **Families**: `/app/api/families/[id]/route.ts` - Family management with AI priority
- **Packs**: `/app/api/packs/[id]/route.ts` - Pack configuration and management
- **Routes**: `/app/api/routes/[id]/route.ts` - Tournee planning and management
- **Visits**: `/app/api/visits/route.ts` - Visit logging and history
- **Volunteers**: `/app/api/volunteers/route.ts` - Volunteer management

### Service Layer
- **articlesService**: `/services/articles-service.ts` - Article CRUD + image upload
- **familiesService**: `/services/families-service.ts` - Family management
- **packsService**: `/services/packs-service.ts` - Pack CRUD with article relations
- **routesService**: `/services/routes-service.ts` - Route/Tournee management

## Integrated Features

### 1. Gestion des Articles
**File**: `/components/articles-screen.tsx`

Features:
- Real-time data fetching from JSON database
- Image upload with Vercel Blob storage
- CRUD operations (Create, Read, Update, Delete)
- Advanced filtering and search
- Image thumbnails in article table
- Mobile-responsive card layout

**Key Changes**:
- Removed mock data imports
- Added `useEffect` for API data fetching
- Integrated `articlesService` for all operations
- Image preview and upload functionality
- Categories: Nourriture, Hygiène, Bébé, Vêtements, Médical, Éducation, Autre

### 2. Gestion des Packs
**File**: `/components/packs-screen.tsx`

Features:
- Real API integration for pack management
- Display article images in pack items
- Add/edit/delete packs with articles
- Visual pack composition

**Key Changes**:
- Replaced mock data with `packsService` calls
- Added article image display in pack items
- Load both packs and articles on component mount
- Image thumbnails for articles in packs

### 3. Gestion des Familles
**File**: `/components/family-list-screen.tsx`

Features:
- Real data fetching from JSON database
- AI-powered priority scoring
- Search and filtering by priority/location
- Family profile with all details

**Key Changes**:
- Removed `MOCK_FAMILIES` dependency
- Added `useEffect` for API calls
- Dynamic priority calculation from AI data
- Real-time filter and search

### 4. Gestion des Tournées (Routes)
**Files**: `/components/tournee-creation-screen.tsx`, route planning screens

Features:
- Create and manage delivery routes
- Assign families and packs to routes
- Status tracking (planned, active, completed)
- Route optimization

**Integration**:
- Routes API with CRUD support
- Search functionality for routes
- Status-based filtering

### 5. Cart/Visit Registration
**File**: `/components/visit-registration-drawer.tsx`

Features:
- Pack selection for visits
- Quantity management
- Visit notes and documentation
- Integration with route management

**Key Features**:
- Uses `packsService` to fetch available packs
- Manages distributed packs per visit
- Saves visit data to database
- Links visits to families and routes

## Database Schema

### Collection: articles
```typescript
{
  id: string;
  name: string;
  category: 'nourriture' | 'hygiène' | 'bébé' | 'vêtements' | 'médical' | 'éducation' | 'autre';
  description: string;
  stock: number;
  minStock: number;
  status: 'actif' | 'inactif' | 'rupture';
  price?: number;
  unit: string;
  imageUrl?: string;  // Vercel Blob URL
  imageKey?: string;  // Storage key for deletion
  createdAt: string;
  updatedAt: string;
}
```

### Collection: families
```typescript
{
  id: string;
  name: string;
  referenceNumber: string;
  contactPerson: string;
  phoneNumber: string;
  email?: string;
  address: string;
  gouvernorat: string;
  ville: string;
  numberOfMembers: number;
  status: 'active' | 'inactive' | 'paused';
  aiPriority?: AIPriority;
  selectedPacks?: string[];  // Pack IDs
  // ... other fields
  createdAt: string;
  updatedAt: string;
}
```

### Collection: packs
```typescript
{
  id: string;
  name: string;
  description: string;
  category: string;
  items: PackItem[];  // { articleId, quantity }
  status: 'actif' | 'inactif';
  createdAt: string;
  updatedAt: string;
}
```

### Collection: routes
```typescript
{
  id: string;
  name: string;
  description?: string;
  date: string;
  status: 'planned' | 'active' | 'completed' | 'cancelled';
  volunteerId?: string;
  stops: RouteStop[];  // Family locations
  totalDistance?: number;
  estimatedDuration?: number;
  mode: 'auto' | 'manual';
  createdAt: string;
  updatedAt: string;
}
```

### Collection: visits
```typescript
{
  id: string;
  familyId: string;
  volunteerId?: string;
  routeId?: string;
  date: string;
  type: 'regular' | 'urgent' | 'follow_up' | 'initial';
  status: 'planned' | 'completed' | 'cancelled' | 'missed';
  packsDelivered?: string[];  // Pack IDs
  notes: string;
  duration?: number;
  createdAt: string;
  updatedAt: string;
}
```

## API Endpoints Reference

### Articles
- `GET /api/articles` - List all articles
- `GET /api/articles?id=xxx` - Get single article
- `POST /api/articles` - Create article
- `PATCH /api/articles/[id]` - Update article
- `DELETE /api/articles/[id]` - Delete article
- `POST /api/articles/upload` - Upload image
- `DELETE /api/articles/upload?imageKey=xxx` - Delete image

### Families
- `GET /api/families` - List families (with filters)
- `GET /api/families?priority=critical` - Filter by priority
- `POST /api/families` - Create family
- `PATCH /api/families/[id]` - Update family
- `DELETE /api/families/[id]` - Delete family (cascading)

### Packs
- `GET /api/packs` - List all packs
- `POST /api/packs` - Create pack
- `PATCH /api/packs/[id]` - Update pack
- `DELETE /api/packs/[id]` - Delete pack

### Routes
- `GET /api/routes` - List routes
- `GET /api/routes?status=active` - Filter by status
- `POST /api/routes` - Create route
- `PATCH /api/routes/[id]` - Update route
- `DELETE /api/routes/[id]` - Delete route

### Visits
- `GET /api/visits` - List visits
- `POST /api/visits` - Log visit
- `PATCH /api/visits/[id]` - Update visit

## Service Usage Examples

### Articles Service
```typescript
import { articlesService } from '@/services/articles-service';

// Fetch all articles
const articles = await articlesService.getAll();

// Create with image
const newArticle = await articlesService.create({
  name: 'Article Name',
  category: 'nourriture',
  description: 'Description',
  stock: 100,
  minStock: 10,
  unit: 'kg'
});

// Upload image
const { imageUrl, imageKey } = await articlesService.uploadImage(file, articleId);

// Update article
await articlesService.update(articleId, { stock: 50 });

// Delete article
await articlesService.delete(articleId);
```

### Families Service
```typescript
import { familiesService } from '@/services/families-service';

// Fetch families
const families = await familiesService.getAll();

// Get by priority
const critical = await familiesService.getByPriority('critical');

// Add packs to family
await familiesService.addPacksToFamily(familyId, ['pack-1', 'pack-2']);

// Remove pack from family
await familiesService.removePackFromFamily(familyId, 'pack-1');
```

### Packs Service
```typescript
import { packsService } from '@/services/packs-service';

// Create pack with items
const newPack = await packsService.create({
  name: 'Pack Name',
  description: 'Description',
  category: 'basic',
  items: [
    { articleId: 'art-1', quantity: 2 },
    { articleId: 'art-2', quantity: 3 }
  ],
  status: 'actif'
});

// Get articles in pack
const articles = await packsService.getArticlesByIds(pack.items.map(i => i.articleId));

// Clone pack
const cloned = await packsService.clone(packId);
```

## Real Data Flow

### Article Creation with Image
1. User fills form and selects image
2. Form submits → `handleCreateArticle()`
3. Image uploads via `/api/articles/upload`
4. Article created via `/api/articles` POST
5. Both stored in `/data/db.json`
6. Image stored in `/public/articles/`
7. UI updates with new article

### Family Management
1. Load families from API
2. Display in list with search/filter
3. Edit/delete updates via PATCH/DELETE
4. AI priority recalculated on update
5. Audit logs created for all changes

### Pack Distribution (Cart)
1. Visit registration opened
2. Load available packs from service
3. User selects packs and quantities
4. Submit creates visit record
5. Links packs, families, and routes
6. All data persisted to database

## Data Persistence & Reliability

### Atomic Writes
- All writes use temporary file pattern
- File renamed only after successful write
- Prevents corruption on interruption

### Cascading Deletes
- Delete family → cleanup visits, route stops, alerts
- Delete pack → update families' selectedPacks
- Maintain referential integrity

### Audit Trail
- Every action logged with timestamp
- Tracks: create, update, delete, delete (cascade)
- Audit logs in `/data/db.json`

### Data Recovery
- Backup before critical operations
- Seed data available for reset
- Atomic writes prevent partial states

## Deployment Considerations

### Environment Variables
- Images stored locally in `/public/articles/`
- Database file in `/data/db.json`
- No external dependencies for persistence

### File System Requirements
- Write access to `/public/articles/`
- Write access to `/data/db.json`
- .gitignore entries for dynamic files

### Performance
- Atomic writes are fast for typical data sizes
- JSON parsing is efficient for <1MB files
- Consider migration to DB for >10MB data

## Migration Path

If you need to migrate to a real database (PostgreSQL, etc.):

1. Create new DB schema matching `/lib/types.ts`
2. Write migration script from `db.json`
3. Replace `readDB`/`writeDB` in `/lib/db.ts`
4. Keep API endpoints unchanged
5. Services continue working without modification

## Testing the Integration

1. Navigate to each screen: Articles, Families, Packs, Routes
2. Test CRUD operations (Create, Read, Update, Delete)
3. Upload images in articles
4. Verify data persists in `/data/db.json`
5. Check search and filter functionality
6. Test cascading deletes (delete family)
7. Verify audit logs

## Troubleshooting

### Images not displaying
- Check `/public/articles/` directory exists
- Verify `NEXT_PUBLIC_BLOB_STORE_ENABLED` if using external storage
- Check image URL format in browser console

### Data not persisting
- Ensure `/data/` directory is writable
- Check file permissions on `db.json`
- Look for errors in server logs

### API errors
- Verify request body matches type definitions
- Check API endpoint parameters in network tab
- Review audit logs for operation details

## Future Enhancements

- [ ] Real-time collaboration with WebSockets
- [ ] Full-text search indexing
- [ ] Data validation and schema enforcement
- [ ] Rate limiting on API endpoints
- [ ] Image optimization and CDN
- [ ] Automated backups
- [ ] Database migration tools
