# API Endpoints Reference Guide

Complete API endpoint documentation for all CRUD operations.

## Families API

### List All Families
```
GET /api/families
Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 100)
  - search: string (searches name, contact, ville, gouvernorat, reference)
  - priority: string (filters by priority level)
  - gouvernorat: string (filters by location)
  - status: string (filters by status: active/inactive/paused)

Response: { success: true, data: Family[], pagination: {...} }
```

### Get Single Family
```
GET /api/families/{id}

Response: { success: true, data: Family }
Status: 404 if not found
```

### Create Family
```
POST /api/families
Body: {
  name: string (required)
  referenceNumber: string
  contactPerson: string (required)
  phoneNumber: string (required)
  address: string
  gouvernorat: string
  ville: string
  codePostal?: string
  latitude: number (required for map display)
  longitude: number (required for map display)
  numberOfMembers: number
  childrenUnder6: number
  elderlyMembers: number
  chronicDiseases: boolean
  disabilities: boolean
  medicalNeeds: string
  notes: string
  status: 'active' | 'inactive' | 'paused'
  incomeLevel?: 'none' | 'very_low' | 'low' | 'medium'
  employmentStatus?: 'unemployed' | 'informal' | 'part_time' | 'employed'
  housingCondition?: 'homeless_risk' | 'unsafe' | 'rent' | 'owned'
  foodInsecurity?: 'severe' | 'moderate' | 'mild' | 'none'
  urgentNeeds?: string[]
  domesticInstability?: boolean
}

Response: { success: true, data: Family }
Note: AI priority computed automatically
```

### Update Family
```
PATCH /api/families/{id}
Body: Partial<Family> (any fields to update)

Response: { success: true, data: Family }
Note: AI priority recomputed on update
```

### Delete Family
```
DELETE /api/families/{id}

Response: { success: true }
Note: Cascading delete:
  - All visits for this family removed
  - All route stops referencing this family removed
  - All alerts for this family removed
  - Audit log created
Status: 404 if not found
```

---

## Articles API

### List All Articles
```
GET /api/articles
Query Parameters:
  - category: string (filters by category)
  - status: string (filters by status)
  - page: number (default: 1)
  - limit: number (default: 100)

Response: { success: true, data: Article[], pagination: {...} }
```

### Get Single Article
```
GET /api/articles/{id}

Response: { success: true, data: Article }
```

### Create Article
```
POST /api/articles
Body: {
  name: string (required)
  category: 'nourriture' | 'hygiène' | 'bébé' | 'vêtements' | 'médical' | 'éducation' | 'autre'
  description: string
  stock: number
  minStock: number
  status: 'actif' | 'inactif' | 'rupture'
  price?: number
  unit: string
  imageUrl?: string (URL to image in Vercel Blob)
  imageKey?: string (storage key)
}

Response: { success: true, data: Article }
```

### Update Article
```
PATCH /api/articles/{id}
Body: Partial<Article>

Response: { success: true, data: Article }
```

### Delete Article
```
DELETE /api/articles/{id}

Response: { success: true }
Note: Image removed from Vercel Blob if present
```

### Upload Article Image
```
POST /api/articles/upload
Body: FormData with:
  - file: File object
  - articleId?: string

Response: { success: true, url: string, key: string }
```

---

## Routes/Tournées API

### List All Routes
```
GET /api/routes
Query Parameters:
  - status: string (filters by status)
  - volunteerId: string (filters by volunteer)
  - date: string (filters by date)

Response: { success: true, data: Route[], pagination: {...} }
```

### Get Single Route
```
GET /api/routes/{id}

Response: { success: true, data: Route }
```

### Create Route
```
POST /api/routes
Body: {
  name: string (required)
  description?: string
  date: string (ISO date)
  volunteerId?: string
  volunteerName?: string
  stops: RouteStop[] (array of family stops)
  mode: 'auto' | 'manual'
  status: 'planned' | 'active' | 'completed' | 'cancelled'
}

Response: { success: true, data: Route }
```

### Update Route
```
PATCH /api/routes/{id}
Body: Partial<Route>

Response: { success: true, data: Route }
```

### Delete Route
```
DELETE /api/routes/{id}

Response: { success: true }
```

---

## Visits API

### List All Visits
```
GET /api/visits
Query Parameters:
  - familyId: string (filters by family)
  - status: string (filters by status)
  - date: string (filters by date)
  - volunteerId: string (filters by volunteer)

Response: { success: true, data: Visit[], pagination: {...} }
```

### Log Visit
```
POST /api/visits
Body: {
  familyId: string (required)
  familyName: string
  volunteerId?: string
  volunteerName?: string
  routeId?: string
  date: string (ISO date)
  type: 'regular' | 'urgent' | 'follow_up' | 'initial'
  status: 'planned' | 'completed' | 'cancelled' | 'missed'
  aidType: string
  packsDelivered?: string[] (array of pack IDs)
  notes: string
  duration?: number (minutes)
}

Response: { success: true, data: Visit }
```

### Update Visit
```
PATCH /api/visits/{id}
Body: Partial<Visit>

Response: { success: true, data: Visit }
```

### Delete Visit
```
DELETE /api/visits/{id}

Response: { success: true }
```

---

## Packs API

### List All Packs
```
GET /api/packs
Query Parameters:
  - status: string (filters by status)
  - category: string (filters by category)

Response: { success: true, data: Pack[], pagination: {...} }
```

### Get Single Pack
```
GET /api/packs/{id}

Response: { success: true, data: Pack }
```

### Create Pack
```
POST /api/packs
Body: {
  name: string (required)
  description: string
  category: string
  items: PackItem[] (array of { articleId, quantity })
  status: 'actif' | 'inactif'
}

Response: { success: true, data: Pack }
```

### Update Pack
```
PATCH /api/packs/{id}
Body: Partial<Pack>

Response: { success: true, data: Pack }
```

### Delete Pack
```
DELETE /api/packs/{id}

Response: { success: true }
```

---

## Volunteers API

### List All Volunteers
```
GET /api/volunteers
Query Parameters:
  - role: string (filters by role)
  - status: string (filters by status)

Response: { success: true, data: Volunteer[], pagination: {...} }
```

### Create Volunteer
```
POST /api/volunteers
Body: {
  name: string (required)
  email?: string
  phone?: string
  role: 'volunteer' | 'coordinator'
  status: 'active' | 'inactive'
}

Response: { success: true, data: Volunteer }
```

### Update Volunteer
```
PATCH /api/volunteers/{id}
Body: Partial<Volunteer>

Response: { success: true, data: Volunteer }
```

---

## Alerts API

### List All Alerts
```
GET /api/alerts
Query Parameters:
  - familyId: string (filters by family)
  - severity: string (filters by severity)
  - status: string (filters by status)

Response: { success: true, data: Alert[], pagination: {...} }
```

### Create Alert
```
POST /api/alerts
Body: {
  familyId: string (required)
  familyName: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  type: string
  message: string
  status: 'open' | 'acknowledged' | 'resolved'
}

Response: { success: true, data: Alert }
```

---

## Dashboard API

### Get Dashboard Statistics
```
GET /api/dashboard
Response: {
  totalFamilies: number
  totalVisits: number
  totalArticles: number
  criticalFamilies: number
  recentVisits: Visit[]
  upcomingVisits: Visit[]
  alerts: Alert[]
}
```

---

## Error Response Format

All endpoints return standardized error responses:

```typescript
{
  success: false,
  error: "Error message",
  code: "ERROR_CODE",
  status: 400 | 404 | 500
}
```

### Common Status Codes
- `200 OK`: Successful operation
- `201 Created`: Resource created successfully
- `204 No Content`: Successful delete
- `400 Bad Request`: Invalid input
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

---

## Authentication & Authorization

Currently, the API does not require authentication. This should be added before production deployment.

## Rate Limiting

No rate limiting currently implemented. Consider adding before production.

## Data Validation

All inputs are validated server-side:
- Required fields checked
- Type validation
- Range validation for numbers
- Format validation for emails/phones
- Coordinate validation (must be valid Tunisia coordinates)

## Pagination

List endpoints support pagination:
```typescript
{
  data: Array<T>,
  pagination: {
    page: number,
    limit: number,
    total: number,
    totalPages: number
  }
}
```

---

## Integration Examples

### Fetching a family in React
```typescript
const response = await fetch(`/api/families/${familyId}`);
const { data } = await response.json();
console.log(data.name); // Family name
```

### Adding a new family
```typescript
const response = await fetch('/api/families', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Famille Ben Ali',
    contactPerson: 'Ahmed Ben Ali',
    phoneNumber: '21234567890',
    latitude: 36.8065,
    longitude: 10.1957,
    ...otherFields
  })
});
const { data } = await response.json();
```

### Logging a visit
```typescript
const response = await fetch('/api/visits', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    familyId: familyId,
    date: new Date().toISOString(),
    type: 'regular',
    status: 'completed',
    notes: 'Visit completed successfully'
  })
});
```

