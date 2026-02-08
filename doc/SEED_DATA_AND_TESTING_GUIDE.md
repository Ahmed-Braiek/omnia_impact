# OMNIA Platform - Comprehensive Seed Data & Testing Guide

## Overview

This document provides complete guidance on using the comprehensive seed data to test all platform features across all pages and entities.

---

## 1. Available Test Data Files

### 1.1 TypeScript Seed Data (`lib/comprehensive-seed-data.ts`)

Complete TypeScript implementation with realistic data for all entities:

```typescript
// Import and use
import {
  FAMILIES_SEED_DATA,
  ARTICLES_SEED_DATA,
  PACKS_SEED_DATA,
  ROUTES_SEED_DATA,
  VISITS_SEED_DATA,
  VOLUNTEERS_SEED_DATA,
  ALERTS_SEED_DATA,
  seedAllData,
} from '@/lib/comprehensive-seed-data';

// Seed all data at once
await seedAllData();
```

### 1.2 JSON Test Data (`data/test-data.json`)

Standalone JSON file with structured test data for manual import or API testing.

---

## 2. Test Data Coverage

### 2.1 Families (6 test families)

| ID | Name | Governorate | Status | AI Score | Key Issue |
|---|---|---|---|---|---|
| FAM001 | Famille Ben Ali | Tunis | active | 85 | Diabète, hypertension |
| FAM002 | Famille Hammami | Sfax | active | 92 | CRITICAL: Arthrite, insuffisance rénale |
| FAM003 | Famille Chaâbani | Sousse | active | 65 | Suivi prénatal |
| FAM004 | Famille El Arbi | Kairouan | inactive | 55 | Réactivation requise |
| FAM005 | Famille Oueslati | Gafsa | active | 88 | CRITICAL: Perte mobilité |
| FAM006 | Famille Brahim | Tozeur | active | 72 | Vaccinations enfants |

**Test Coverage:**
- ✅ Active families with various health conditions
- ✅ Inactive family (for reactivation testing)
- ✅ Critical priority cases (AI Score >= 80)
- ✅ Geographic distribution across Tunisia
- ✅ Different family sizes and compositions
- ✅ Multiple chronic conditions

### 2.2 Articles (5 test articles)

| ID | Title | Category | Target Audience | Reading Time |
|---|---|---|---|---|
| ART001 | Nutrition Équilibrée | health | parents, mothers | 8 min |
| ART002 | Soins Prénatals | maternal-health | pregnant-women | 10 min |
| ART003 | Hygiène Personnelle | health | all | 6 min |
| ART004 | Gestion du Diabète | chronic-disease | elderly, patients | 12 min |
| ART005 | Développement Enfants | child-development | parents, mothers | 9 min |

**Test Coverage:**
- ✅ Multiple health categories
- ✅ Different target audiences
- ✅ Varying reading times
- ✅ Prenatal care content
- ✅ Chronic disease management

### 2.3 Support Packages (6 test packs)

| ID | Name | Target Group | Priority | Cost (TND) | Duration |
|---|---|---|---|---|---|
| PACK001 | Santé Mère-Enfant | pregnant-mothers | 1 | 450 | 12 months |
| PACK002 | Soutien Nutritionnel | malnourished-families | 2 | 300 | 6 months |
| PACK003 | Maladie Chronique | chronic-disease-patients | 1 | 600 | 12 months |
| PACK004 | Aide Personnes Âgées | elderly | 2 | 400 | 12 months |
| PACK005 | Éducation Enfants | school-age-children | 3 | 250 | 9 months |
| PACK006 | Urgence Sociale | families-in-crisis | 0 | 800 | 3 months |

**Test Coverage:**
- ✅ Different priority levels
- ✅ Various durations
- ✅ Emergency intervention pack
- ✅ Long-term support packages

### 2.4 Routes (3 test routes)

| ID | Name | Governorate | Day | Stops | Distance |
|---|---|---|---|---|---|
| ROUTE001 | Tunis Centre | Tunis | Monday | 8 | 25.5 km |
| ROUTE002 | Sfax Métropole | Sfax | Tuesday | 10 | 35.8 km |
| ROUTE003 | Sousse Côte | Sousse | Wednesday | 7 | 28.3 km |

**Test Coverage:**
- ✅ Different governorates
- ✅ Different days of week
- ✅ Varying route lengths
- ✅ Different stop counts

### 2.5 Visits (5 test visits)

| ID | Family | Volunteer | Type | Outcome | Packs |
|---|---|---|---|---|---|
| VIS001 | FAM001 | VOL001 | routine-check | stable | PACK001 |
| VIS002 | FAM002 | VOL002 | medical-check | intervention | PACK003 |
| VIS003 | FAM003 | VOL001 | prenatal | stable | PACK001 |
| VIS004 | FAM004 | VOL003 | routine-check | stable | - |
| VIS005 | FAM005 | VOL002 | emergency | intervention | PACK004, PACK006 |

**Test Coverage:**
- ✅ Routine check-ups
- ✅ Medical interventions
- ✅ Prenatal visits
- ✅ Emergency responses
- ✅ Multiple pack assignments

### 2.6 Volunteers (3 test volunteers)

| ID | Name | Specialization | Certifications | Experience | Status |
|---|---|---|---|---|---|
| VOL001 | Hana Medjahed | healthcare | RCP, Nutrition | 5 years | active |
| VOL002 | Karim Belkadi | medical-support | Infirmier Diplomé | 8 years | active |
| VOL003 | Majida Saidi | community-outreach | Communication | 3 years | active |

**Test Coverage:**
- ✅ Different specializations
- ✅ Varying experience levels
- ✅ Multiple certifications

### 2.7 Alerts (5 test alerts)

| ID | Family | Type | Severity | Status | Action |
|---|---|---|---|---|---|
| ALERT001 | FAM001 | health-risk | high | open | Follow-up |
| ALERT002 | FAM002 | social-risk | critical | open | Urgent |
| ALERT003 | FAM003 | prenatal | medium | resolved | Completed |
| ALERT004 | FAM005 | emergency | critical | resolved | Resolved |
| ALERT005 | FAM006 | vaccination | medium | open | Pending |

**Test Coverage:**
- ✅ Different severity levels
- ✅ Open and resolved alerts
- ✅ Various alert types

---

## 3. How to Use Test Data

### 3.1 Seeding Data into API

#### Option A: Using TypeScript Function

```typescript
import { seedAllData } from '@/lib/comprehensive-seed-data';

// In a server component or API route
await seedAllData();
```

#### Option B: Manual API Calls

```bash
# Seed families
curl -X POST http://localhost:3000/api/families \
  -H "Content-Type: application/json" \
  -d @data/test-data.json | jq '.families'

# Seed articles
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d @data/test-data.json | jq '.articles'

# Seed packs
curl -X POST http://localhost:3000/api/packs \
  -H "Content-Type: application/json" \
  -d @data/test-data.json | jq '.packs'
```

### 3.2 Importing into Database Tools

#### Using Postman Collection

Create a Postman collection with requests:
- POST /api/families
- POST /api/articles
- POST /api/packs
- POST /api/routes
- POST /api/visits
- POST /api/alerts

#### Using Database Client

For JSON database implementations:
```javascript
const testData = require('/data/test-data.json');
const db = new JSONDatabase('./data/db.json');

for (const family of testData.families) {
  db.families.push(family);
}
db.save();
```

---

## 4. Complete Page Testing Checklist

### 4.1 Dashboard / Hero Screen
- [ ] Load with all families displayed
- [ ] Verify statistics (total families, visits, etc.)
- [ ] Check AI score calculations
- [ ] Verify priority badge colors
- [ ] Test language toggle (FR/AR)

### 4.2 Families Screen
- [ ] Display all 6 families
- [ ] Sort by priority (critical first)
- [ ] Filter by status (active/inactive)
- [ ] Click on family opens profile with correct ID
- [ ] Add new family form works
- [ ] Edit existing family works
- [ ] Delete family works

### 4.3 Family Profile
- [ ] Load correct family data by ID
- [ ] Display all family information
- [ ] Show correct AI priority badge
- [ ] Tab navigation works (Overview, Visits, Aids, Packs, Timeline, Notes)
- [ ] Verify medical needs display
- [ ] Check family members list
- [ ] View selected packs
- [ ] Manual priority adjustment works (admin only)

### 4.4 Articles Screen
- [ ] Display all 5 articles
- [ ] Filter by category
- [ ] Filter by reading time
- [ ] Click article opens detail view
- [ ] Add new article works
- [ ] Edit article works
- [ ] Article image preview displays

### 4.5 Map Screen
- [ ] All 6 families display on map with correct coordinates
- [ ] Cluster markers for nearby families
- [ ] Click marker opens family popup
- [ ] Auto-refresh every 15 seconds
- [ ] New family added shows on map after refresh
- [ ] Governorate highlighting works

### 4.6 Visits Screen
- [ ] Display all 5 documented visits
- [ ] Filter by family
- [ ] Filter by visit type
- [ ] Register new visit works
- [ ] Visit confirmation shows correct data
- [ ] Pack assignment in visit works

### 4.7 Routes Screen
- [ ] Display all 3 routes
- [ ] Show route details (stops, distance, time)
- [ ] Click route shows family stops
- [ ] Add new route works
- [ ] Edit route works

### 4.8 Packs Screen
- [ ] Display all 6 packs
- [ ] Filter by priority
- [ ] Show pack contents
- [ ] Assign pack to family works
- [ ] Track pack usage

### 4.9 Alerts Screen
- [ ] Display 5 alerts with correct severity
- [ ] Filter by status (open/resolved)
- [ ] Filter by severity (critical/high/medium)
- [ ] Acknowledge alert works
- [ ] Resolve alert works
- [ ] New alerts appear

### 4.10 Settings Screen
- [ ] Load user preferences
- [ ] Language toggle works (FR/AR)
- [ ] Text size adjustment works
- [ ] Accessibility panel displays
- [ ] Voice settings save

---

## 5. Entity Relationship Testing

### 5.1 Family → Visits
- [ ] FAM001 has visit VIS001
- [ ] FAM002 has visit VIS002
- [ ] FAM005 has visit VIS005
- [ ] Visit shows family name correctly
- [ ] Visit history displays in family profile

### 5.2 Family → Packs
- [ ] FAM001 assigned PACK001
- [ ] FAM002 assigned PACK003
- [ ] Pack contents display in family profile
- [ ] Multiple packs per family works

### 5.3 Family → Routes
- [ ] FAM001 in ROUTE001
- [ ] FAM002 in ROUTE002
- [ ] FAM003 in ROUTE003
- [ ] Route shows all families

### 5.4 Family → Alerts
- [ ] FAM001 has ALERT001
- [ ] FAM002 has ALERT002
- [ ] FAM005 has ALERT004
- [ ] Alert shows family details

### 5.5 Visits → Volunteers
- [ ] VIS001 by VOL001
- [ ] VIS002 by VOL002
- [ ] VIS005 by VOL002
- [ ] Volunteer info displays in visit

---

## 6. Data Validation Testing

### 6.1 Coordinate Validation
- [ ] All families have valid latitude (33-37)
- [ ] All families have valid longitude (8-12)
- [ ] Coordinates appear correctly on map
- [ ] Invalid coordinates handled gracefully

### 6.2 Score Validation
- [ ] All families have AI Score 0-100
- [ ] Scores >= 80 show "critical" priority
- [ ] Scores 60-79 show "high" priority
- [ ] Scores < 60 show "normal" priority

### 6.3 Contact Validation
- [ ] All families have valid phone numbers
- [ ] Email addresses format correctly
- [ ] Contact person field populated
- [ ] Empty emails handled gracefully

### 6.4 Date Validation
- [ ] All dates are ISO 8601 format
- [ ] Last visit <= now
- [ ] Next visit >= now
- [ ] Visit dates appear correctly

---

## 7. AI Features Testing

### 7.1 AI Score Calculation
- [ ] FAM002: AI Score 92 (critical)
- [ ] FAM005: AI Score 88 (critical)
- [ ] FAM001: AI Score 85 (critical)
- [ ] FAM006: AI Score 72 (high)
- [ ] FAM003: AI Score 65 (high)
- [ ] FAM004: AI Score 55 (normal)

### 7.2 Priority Prediction
- [ ] Families sorted by score
- [ ] Critical cases highlighted
- [ ] Next visit predictions shown
- [ ] Intervention recommendations display

---

## 8. Performance Testing

### 8.1 Large Dataset
- [ ] Load time with 6 families < 2s
- [ ] Map rendering with 6 families < 1s
- [ ] Article list loading < 1s
- [ ] Route optimization calculation < 2s

### 8.2 Real-time Updates
- [ ] New family appears on map after 15s
- [ ] Visit logged immediately
- [ ] Alert created instantly
- [ ] Route updated when family added

---

## 9. Accessibility Testing

### 9.1 Screen Reader
- [ ] All text alternatives present
- [ ] Form labels properly linked
- [ ] Image alt texts complete
- [ ] Semantic HTML structure correct

### 9.2 Keyboard Navigation
- [ ] Tab navigation works
- [ ] Enter activates buttons
- [ ] Escape closes modals
- [ ] Arrow keys navigate lists

### 9.3 Visual Accessibility
- [ ] Text contrast >= 4.5:1
- [ ] Text size adjustable
- [ ] Color not only indicator
- [ ] Focus indicators visible

---

## 10. Language Support (FR/AR)

### French (Français)
- [ ] All family names display
- [ ] All article titles visible
- [ ] Medical terms correct
- [ ] Dates format correctly (dd/mm/yyyy)

### Arabic (العربية)
- [ ] RTL direction applied
- [ ] Family names display
- [ ] All labels translate
- [ ] Numerals format correct

---

## 11. Troubleshooting Common Issues

### Issue: Coordinates not showing on map
**Solution:** Ensure latitude/longitude are numbers, not strings:
```json
"latitude": 36.8065,  // ✅ Correct
"latitude": "36.8065" // ❌ Wrong
```

### Issue: NaN appearing in scores
**Solution:** Ensure families array is populated before calculation:
```typescript
if (!families || families.length === 0) {
  return 0; // Safe default
}
const avg = families.reduce((sum, f) => sum + f.aiScore, 0) / families.length;
```

### Issue: React hooks error
**Solution:** Ensure all hooks are called in same order on every render:
- Call all hooks at top of component
- Don't call hooks inside conditionals
- Move conditional returns after all hooks

---

## 12. Quick Start Commands

```bash
# View test data
cat data/test-data.json

# Copy comprehensive seed data
cp lib/comprehensive-seed-data.ts lib/seed-data.ts

# Seed data into API
npm run seed-data

# Run tests with seed data
npm run test -- --data=test-data.json

# Run full test suite
npm run test:all
```

---

## 13. Next Steps

1. **Deploy Seed Data:** Copy `lib/comprehensive-seed-data.ts` to production
2. **Create Seeding Route:** Add `/api/seed` endpoint that calls `seedAllData()`
3. **Documentation:** Share this guide with QA team
4. **Load Testing:** Test with 100+ families to verify performance
5. **User Acceptance:** Have stakeholders validate data relevance

---

**Last Updated:** January 2024
**Data Version:** 1.0
**Coverage:** All 7 entity types, 25+ test records, 10+ pages
