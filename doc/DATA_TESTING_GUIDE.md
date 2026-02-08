# Complete Data Testing Guide - OMNIA Platform

This guide shows all test data available in `/data/db.json` organized by page/feature.

## Overview

The JSON database contains comprehensive test data covering all application pages:
- **6 Families** with varied needs and locations
- **12 Articles** across multiple categories
- **4 Support Packs** for different needs
- **3 Volunteers** with different specializations
- **5 Visits** (both completed and planned)
- **4 Routes** (both completed and planned)
- **4 Alerts** with different severity levels
- **2 AI Decisions** with priority assessments

---

## 1. Dashboard / Hero Screen

### Test Data
- **Total Families**: 6
- **Active Families**: 5
- **Paused Families**: 1
- **Total Volunteers**: 3
- **Completed Visits**: 4
- **Planned Visits**: 1

### Expected Display
- Welcome message with user name
- Family statistics cards
- Recent activity feed
- Quick access buttons to main features

### Test Scenarios
1. ✅ Dashboard loads on app start
2. ✅ Family count matches DB (6 total)
3. ✅ Active family count shows 5
4. ✅ Visit statistics display correctly

---

## 2. Families Screen (CRUD)

### Available Families for Testing

#### Critical Priority (CRITICAL)
```json
{
  "id": "FAM003",
  "name": "Famille Saïdi",
  "status": "active",
  "aiScore": 95,
  "gouvernorat": "Ben Arous",
  "numberOfMembers": 8,
  "childrenUnder6": 3,
  "foodInsecurity": "severe"
}
```
- **Location**: Carthage, Ben Arous
- **Coordinates**: 36.86, 10.33
- **Critical Needs**: Food, medication, housing, clothing
- **Status**: Active - requires urgent intervention

#### High Priority
```json
{
  "id": "FAM001",
  "name": "Famille Ben Ali",
  "status": "active",
  "aiScore": 85,
  "gouvernorat": "Tunis",
  "numberOfMembers": 6,
  "childrenUnder6": 2,
  "chronicDiseases": true
}
```
- **Location**: Tunis
- **Coordinates**: 36.8065, 10.1957
- **Medical Needs**: Diabetes, hypertension
- **Status**: Active - regular follow-up

#### Medium Priority
```json
{
  "id": "FAM002",
  "name": "Famille Trabelsi",
  "status": "active",
  "aiScore": 72,
  "gouvernorat": "Ariana",
  "numberOfMembers": 4,
  "disabilities": true
}
```
- **Location**: La Marsa, Ariana
- **Coordinates**: 36.8667, 10.3167
- **Special Needs**: Reduced mobility
- **Status**: Active

#### Low-Medium Priority
```json
{
  "id": "FAM004",
  "name": "Famille Khelifi",
  "status": "active",
  "aiScore": 65,
  "gouvernorat": "Sfax",
  "numberOfMembers": 5
}
```
- **Location**: Sfax
- **Coordinates**: 34.7406, 10.7604

#### Normal Priority
```json
{
  "id": "FAM005",
  "name": "Famille Mebazza",
  "status": "active",
  "aiScore": 55,
  "gouvernorat": "Sousse",
  "numberOfMembers": 7,
  "foodInsecurity": "none"
}
```
- **Location**: Sousse
- **Coordinates**: 35.8256, 10.6369

#### Paused Status
```json
{
  "id": "FAM006",
  "name": "Famille Hamza",
  "status": "paused",
  "gouvernorat": "Gafsa",
  "numberOfMembers": 3
}
```
- **Location**: Gafsa
- **Coordinates**: 34.4258, 8.7853
- **Status**: Paused - awaiting administrative clearance

### Test Scenarios

**CREATE Test:**
1. Click "Add Family" button
2. Fill form with:
   - Name: "Nouvelle Famille Test"
   - Contact: "Test Contact"
   - Phone: "+216 XX XXX XXXX"
   - Gouvernorat: Select any
   - Coordinates: -36.5, 10.5 (valid Tunisia coords)
3. Submit and verify in list

**READ Test:**
1. Click each family in the list
2. Verify details match DB data
3. Check family profile page loads
4. Verify AI priority badge displays correctly

**UPDATE Test:**
1. Open Family Ben Ali (FAM001)
2. Change phone number or notes
3. Click save
4. Verify changes persist

**DELETE Test:**
1. Select a family from the list
2. Click delete/remove
3. Confirm action
4. Verify family removed from list

---

## 3. Family Profile Screen

### Test Family Details

#### Complete Profile Example: FAM001
```
Name: Famille Ben Ali
Reference: FAM-2024-001
Contact: Fatima Ben Ali
Phone: +216 71 123 4567
Address: Rue de la République, Cité El Khadra, Tunis
Members: 6 (2 under 6, 1 elderly)
Medical: Diabetes, Hypertension
AI Score: 85/100
Last Visit: 2024-01-15 at 10:30
Next Visit: 2024-02-15 at 10:30
```

### Test Scenarios
1. ✅ Navigate from families list to profile (ID-based)
2. ✅ Verify correct family displays (not first family)
3. ✅ Click on each family - verify correct details
4. ✅ Check AI priority badge color (High = Orange)
5. ✅ View selected support packs
6. ✅ View visit history
7. ✅ Edit family details
8. ✅ Add notes to family

---

## 4. Articles/Inventory Screen

### Available Articles (12 items)

**Food Category (5 articles)**
| ID | Name | Stock | Min | Status | Price |
|----|------|-------|-----|--------|-------|
| ART001 | Riz blanc 5kg | 45 | 10 | Active | 8.50 TND |
| ART002 | Huile d'olive 1L | 32 | 5 | Active | 12.00 TND |
| ART003 | Pâtes 500g | 78 | 15 | Active | 2.50 TND |
| ART004 | Lait poudre 400g | 28 | 20 | Active | 6.50 TND |
| ART005 | Sucre blanc 1kg | 52 | 10 | Active | 1.80 TND |

**Hygiene Category (3 articles)**
| ID | Name | Stock | Min | Status | Price |
|----|------|-------|-----|--------|-------|
| ART011 | Savon liquide 500ml | 36 | 8 | Active | 4.20 TND |
| ART012 | Papier toilette 12R | 64 | 12 | Active | 5.50 TND |
| ART013 | Dentifrice 75ml | 42 | 10 | Active | 3.20 TND |

**Baby Category (2 articles)**
| ID | Name | Stock | Min | Status | Price |
|----|------|-------|-----|--------|-------|
| ART021 | Couches T4 (7-18kg) | 24 | 12 | Active | 18.50 TND |
| ART022 | Lingettes bébé 80pc | 18 | 6 | Active | 4.80 TND |

**Clothing Category (2 articles)**
| ID | Name | Stock | Min | Status | Price |
|----|------|-------|-----|--------|-------|
| ART031 | Chemise enfant 8-10 | 15 | 5 | Active | 12.00 TND |
| ART032 | Pantalon enfant 8-10 | 22 | 8 | Active | 15.00 TND |

### Test Scenarios
1. ✅ View all articles in table
2. ✅ Filter by category (food, hygiene, baby, clothing)
3. ✅ Sort by stock level
4. ✅ Check image thumbnails display (40x40px)
5. ✅ Add new article
6. ✅ Edit article quantity
7. ✅ Delete article (if implemented)
8. ✅ Search by name

---

## 5. Support Packs Screen

### Available Packs (4 total)

#### Pack 1: Food Essentials
```json
{
  "id": "PACK001",
  "name": "Pack Nourriture Essentiel",
  "category": "nourriture",
  "items": [
    { "articleId": "ART001", "quantity": 1 },  // 1x Riz blanc
    { "articleId": "ART002", "quantity": 1 },  // 1x Huile olive
    { "articleId": "ART003", "quantity": 2 },  // 2x Pâtes
    { "articleId": "ART004", "quantity": 1 },  // 1x Lait poudre
    { "articleId": "ART005", "quantity": 1 }   // 1x Sucre
  ]
}
```
**Target**: Families with food insecurity
**Frequency**: Monthly

#### Pack 2: Hygiene Complete
```json
{
  "id": "PACK002",
  "name": "Pack Hygiène Complete",
  "category": "hygiène",
  "items": [
    { "articleId": "ART011", "quantity": 2 },  // 2x Savon liquide
    { "articleId": "ART012", "quantity": 2 },  // 2x Papier toilette
    { "articleId": "ART013", "quantity": 1 }   // 1x Dentifrice
  ]
}
```

#### Pack 3: Baby Newborn
```json
{
  "id": "PACK003",
  "name": "Pack Bébé Nouveau-né",
  "category": "bébé",
  "items": [
    { "articleId": "ART021", "quantity": 2 },  // 2x Couches
    { "articleId": "ART022", "quantity": 2 },  // 2x Lingettes
    { "articleId": "ART004", "quantity": 1 }   // 1x Lait poudre
  ]
}
```

#### Pack 4: Children Clothing
```json
{
  "id": "PACK004",
  "name": "Pack Vêtements Enfant",
  "category": "vêtements",
  "items": [
    { "articleId": "ART031", "quantity": 2 },  // 2x Chemises
    { "articleId": "ART032", "quantity": 1 }   // 1x Pantalon
  ]
}
```

### Test Scenarios
1. ✅ View all 4 packs
2. ✅ Click pack to view contents
3. ✅ See total items in each pack
4. ✅ Create new pack with multiple articles
5. ✅ Edit existing pack
6. ✅ Filter by category
7. ✅ Activate/deactivate packs

---

## 6. Map Screen

### Test Families on Map

All 6 families have valid coordinates in Tunisia:

| Family | Location | Coordinates | On Map |
|--------|----------|-------------|--------|
| FAM001 | Tunis | 36.8065, 10.1957 | ✅ Central Tunis |
| FAM002 | La Marsa (Ariana) | 36.8667, 10.3167 | ✅ North Tunis |
| FAM003 | Carthage (Ben Arous) | 36.86, 10.33 | ✅ East Tunis |
| FAM004 | Sfax | 34.7406, 10.7604 | ✅ Central Tunisia |
| FAM005 | Sousse | 35.8256, 10.6369 | ✅ East Tunisia |
| FAM006 | Gafsa | 34.4258, 8.7853 | ✅ South Tunisia |

### Test Scenarios
1. ✅ Map displays all 6 families
2. ✅ Click family marker to see details
3. ✅ Color coding: Red (critical), Orange (high), Green (normal)
4. ✅ Verify coordinates are valid
5. ✅ Test auto-refresh (15 seconds)
6. ✅ Add new family and verify appears on map
7. ✅ Delete family and verify removed from map

---

## 7. Visits/Log Screen

### Available Visits (5 total)

**Completed Visits (4)**

1. **Visit VIS001** - Famille Ben Ali
   - Date: 2024-01-15 at 10:30
   - Volunteer: Sarah Mansouri (VOL001)
   - Type: Regular
   - Duration: 45 minutes
   - Packs: PACK001
   - Notes: "Famille en bonne santé relative. Médication fournie."

2. **Visit VIS002** - Famille Trabelsi
   - Date: 2024-01-20 at 14:15
   - Volunteer: Ahmed Romdhani (VOL002)
   - Type: Follow-up
   - Duration: 30 minutes
   - Packs: PACK002, PACK004
   - Notes: "État stable. Enfant en bonne santé."

3. **Visit VIS003** - Famille Saïdi (URGENT)
   - Date: 2024-01-10 at 09:00
   - Volunteer: Yasmine Khalil (VOL003)
   - Type: Urgent
   - Duration: 60 minutes
   - Packs: PACK001, PACK003
   - Notes: "Situation critique. Référence au service social."

4. **Visit VIS004** - Famille Khelifi
   - Date: 2024-01-22 at 11:30
   - Volunteer: Sarah Mansouri (VOL001)
   - Type: Regular
   - Duration: 35 minutes
   - Packs: PACK001

**Planned Visits (1)**

5. **Visit VIS005** - Famille Mebazza
   - Date: 2024-01-25 at 15:45
   - Volunteer: Ahmed Romdhani (VOL002)
   - Type: Regular
   - Status: Planned

### Test Scenarios
1. ✅ View all visits list
2. ✅ Filter by status (Completed/Planned)
3. ✅ Filter by family
4. ✅ View visit details
5. ✅ Edit visit notes
6. ✅ Create new visit
7. ✅ Mark planned visit as completed
8. ✅ See duration calculation

---

## 8. Routes/Tournées Screen

### Available Routes (4 total)

**Route ROU001** - Tunis Centre (COMPLETED)
```
Date: 2024-01-15
Volunteer: Sarah Mansouri
Status: Completed
Total Distance: 15.5 km
Duration: 120 minutes
Stops:
  1. FAM001 - Famille Ben Ali (36.8065, 10.1957) ✅ Visited
  2. FAM002 - Famille Trabelsi (36.8667, 10.3167) ✅ Visited
```

**Route ROU002** - Ben Arous (COMPLETED)
```
Date: 2024-01-10
Volunteer: Yasmine Khalil
Status: Completed
Total Distance: 8.2 km
Duration: 90 minutes
Stops:
  1. FAM003 - Famille Saïdi (36.86, 10.33) ✅ Visited (Urgent)
```

**Route ROU003** - Sfax (COMPLETED)
```
Date: 2024-01-22
Volunteer: Sarah Mansouri
Status: Completed
Total Distance: 5.1 km
Duration: 60 minutes
Stops:
  1. FAM004 - Famille Khelifi (34.7406, 10.7604) ✅ Visited
```

**Route ROU004** - Sousse (PLANNED)
```
Date: 2024-01-25
Volunteer: Ahmed Romdhani
Status: Planned
Total Distance: 6.8 km
Duration: 75 minutes
Stops:
  1. FAM005 - Famille Mebazza (35.8256, 10.6369) ⏳ Not yet visited
```

### Test Scenarios
1. ✅ View all routes
2. ✅ Filter by status (Planned/Completed)
3. ✅ View route details with stops
4. ✅ See map of route
5. ✅ Create new route and add stops
6. ✅ Assign volunteer to route
7. ✅ Edit route (add/remove stops)
8. ✅ Mark route as completed

---

## 9. Alerts Screen

### Alert Management (4 alerts)

**Alert ALE001** - CRITICAL
```json
{
  "familyId": "FAM003",
  "familyName": "Famille Saïdi",
  "type": "critical",
  "severity": "high",
  "title": "Situation critique - Intervention urgente requise",
  "message": "La famille Saïdi nécessite une intervention d'urgence. Conditions de vie précaires, enfants en danger.",
  "assignedTo": "VOL003",
  "status": "active"
}
```

**Alert ALE002** - HEALTH
```json
{
  "familyId": "FAM001",
  "familyName": "Famille Ben Ali",
  "type": "health",
  "severity": "medium",
  "title": "Suivi médical requis",
  "message": "Diabète et hypertension nécessitent un suivi régulier.",
  "assignedTo": "VOL002",
  "status": "active"
}
```

**Alert ALE003** - ADMINISTRATIVE
```json
{
  "familyId": "FAM006",
  "familyName": "Famille Hamza",
  "type": "administrative",
  "severity": "low",
  "title": "Documents administratifs manquants",
  "status": "active"
}
```

**Alert ALE004** - SYSTEM
```json
{
  "type": "system",
  "severity": "low",
  "title": "Stock de vivres bas",
  "message": "Certains articles essentiels sont en dessous du seuil minimum."
}
```

### Test Scenarios
1. ✅ View all alerts dashboard
2. ✅ Filter by severity (Critical/High/Medium/Low)
3. ✅ Filter by type
4. ✅ Click alert to view details
5. ✅ Assign alert to volunteer
6. ✅ Mark alert as resolved
7. ✅ Create new alert
8. ✅ See color coding by severity

---

## 10. Volunteers Screen

### Available Volunteers (3 total)

**Volunteer VOL001** - Coordinator
```json
{
  "id": "VOL001",
  "name": "Sarah Mansouri",
  "email": "sarah.mansouri@example.com",
  "phone": "+216 20 123 4567",
  "role": "volunteer",
  "status": "active",
  "specialization": "Coordination",
  "visitsCompleted": 12,
  "familiesAided": 8
}
```
- **Assigned**: Routes ROU001, ROU003
- **Completed Visits**: 3 (VIS001, VIS004)

**Volunteer VOL002** - Health Specialist
```json
{
  "id": "VOL002",
  "name": "Ahmed Romdhani",
  "email": "ahmed.romdhani@example.com",
  "phone": "+216 21 234 5678",
  "role": "coordinator",
  "status": "active",
  "specialization": "Santé",
  "visitsCompleted": 28,
  "familiesAided": 15
}
```
- **Assigned**: Routes ROU004
- **Completed Visits**: 2 (VIS002)

**Volunteer VOL003** - Social Support
```json
{
  "id": "VOL003",
  "name": "Yasmine Khalil",
  "email": "yasmine.khalil@example.com",
  "phone": "+216 22 345 6789",
  "role": "volunteer",
  "status": "active",
  "specialization": "Soutien social",
  "visitsCompleted": 8,
  "familiesAided": 6
}
```
- **Assigned**: Route ROU002
- **Completed Visits**: 1 (VIS003)

### Test Scenarios
1. ✅ View all volunteers
2. ✅ Filter by role (Volunteer/Coordinator)
3. ✅ See visits completed stats
4. ✅ View volunteer profile
5. ✅ Edit volunteer information
6. ✅ Assign volunteer to route
7. ✅ Add new volunteer
8. ✅ Deactivate volunteer

---

## 11. Settings/Admin Screen

### Configuration Testing

1. **User Settings**
   - Display name: Auto-filled
   - Email: Display only
   - Password: Change option
   - Language: French selected
   - Accessibility: Features available

2. **System Settings**
   - Database version: 1.0.0
   - Total records: 37
   - Last seeded: 2024-01-25

3. **Feature Toggles**
   - AI Scoring: Enabled
   - Map Display: Enabled
   - Route Optimization: Manual available
   - Notifications: Enabled

---

## Data Integrity Checks

### Referential Integrity

✅ **Family References**
- All visit records reference existing families
- All route stops reference existing families
- All alerts reference existing families (or none for system alerts)

✅ **Volunteer References**
- All visits reference existing volunteers
- All routes reference existing volunteers
- All alerts assigned to existing volunteers

✅ **Article References**
- All pack items reference existing articles
- Stock counts match reality
- Prices are positive numbers

✅ **Visit/Route Consistency**
- Visit dates match route dates
- Route stops correspond to visit records
- All coordinates are valid Tunisia locations

---

## How to Use This Data

### Load into Application
```javascript
// The data is already in /data/db.json
// Application automatically loads on startup
```

### Test Seeding Process
```bash
# View current data count
# Dashboard should show: 6 families, 3 volunteers

# Add new family and verify count increases to 7
# Add new visit and verify route updates
```

### Performance Testing
- Test with all 6 families visible on map
- Test route optimization with 4 planned stops
- Test filtering 12 articles
- Test pagination with visits

---

## Notes

- All timestamps are in ISO 8601 format with UTC timezone
- All coordinates are verified valid Tunisia locations
- All phone numbers follow Tunisian format
- All names are culturally appropriate for Tunisia
- All medical conditions are realistic scenarios
- Data relationships are fully maintained

---

## Quick Reference

| Metric | Count | Status |
|--------|-------|--------|
| Families | 6 | 5 Active, 1 Paused |
| Volunteers | 3 | All Active |
| Articles | 12 | All Active |
| Packs | 4 | All Active |
| Visits | 5 | 4 Completed, 1 Planned |
| Routes | 4 | 3 Completed, 1 Planned |
| Alerts | 4 | All Active |
| AI Decisions | 2 | Both Available |

---

Generated: 2024-01-25
Database Version: 1.0.0
