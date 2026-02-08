# Tournée Feature - Complete Flow Guide

## Overview
This document guides you through the complete Tournée (Route) feature implementation that matches the design system perfectly.

## Flow Diagram

```
Menu "Tournées" (id: 'routes')
    ↓
RoutePlanningScreen
    ├─ No Active Tournee → Shows Empty State with "Create Tournée" Button
    │   ├─ Features overview cards
    │   └─ CTA Button: "Créer une tournée"
    │
    └─ Active Tournee → Shows Active Tournee Banner
        ├─ Progress indicator
        ├─ Resume button
        └─ Cancel button

Click "Créer une tournée" Button
    ↓
TourneeCreationScreen (page='create-tournee')
    ├─ STEP 1: Mode Selection
    │   ├─ "Sélection automatique" - AI-powered quick selection
    │   └─ "Sélection manuelle" - Full control selection
    │
    ├─ STEP 2: Family Selection
    │   ├─ Auto Mode:
    │   │   ├─ Number picker (5, 10, 15, 20, 25)
    │   │   ├─ Preview list of selected families
    │   │   └─ Ability to remove families
    │   │
    │   └─ Manual Mode:
    │       ├─ Search input
    │       ├─ Family list with checkboxes
    │       ├─ Summary panel showing selected families
    │       └─ Remove buttons for each selected family
    │
    ├─ Mode Switch Safety
    │   └─ If user switches mode with selection → Confirmation Modal
    │       ├─ Warning: "Changer le mode effacera la sélection actuelle"
    │       ├─ "Annuler" button
    │       └─ "Confirmer" button
    │
    ├─ STEP 3: Review
    │   ├─ Summary stats (count, avg score, total members)
    │   ├─ Full ordered list of selected families
    │   ├─ "Modifier" button → Back to Step 2
    │   └─ "Créer la tournée" button → Save & Return to Routes
    │
    └─ After Creation
        ├─ Saves tournee to localStorage with:
        │   ├─ familyIds: string[] (source of truth)
        │   ├─ families: Family[] (full data for immediate use)
        │   ├─ startTime: ISO string (for today check)
        │   └─ createdAt: ISO string
        │
        └─ Redirects to 'routes' page
            ↓
            RoutePlanningScreen shows Active Tournee state

```

## File Structure

### Core Files
- **`/data/mockFamilies.ts`** - Single source of truth (25 families)
- **`/hooks/use-families.ts`** - Unified hook (API-first + mock fallback)
- **`/components/tournee-creation-screen.tsx`** - Complete creation flow
- **`/components/route-planning-screen.tsx`** - List & active tournee views
- **`/components/confirm-mode-switch-modal.tsx`** - Mode switch safety

### Key Functions

#### `useFamilies()` Hook
```typescript
// Returns families from API (if available) or mock fallback
const { families, source, isLoading, error } = useFamilies();
// source: 'api' | 'mock'
```

#### `autoSelectFamilies(families, count)` 
```typescript
// Deterministic selection algorithm
// Priority: AI Score (desc) → Status → ID (stable)
const selected = autoSelectFamilies(families, 5);
// Always returns same 5 families for same input
```

#### `mapFamilyIds(ids, families)`
```typescript
// Efficiently maps IDs to full family objects
const families = mapFamilyIds(['FAM001', 'FAM002'], allFamilies);
```

#### `validateTourneeSelection(ids, families)`
```typescript
// Validates selection and returns error message if invalid
const error = validateTourneeSelection(formData.selectedFamilyIds, families);
```

## Design System Integration

### Colors Used
- **Primary**: `from-primary to-primary/90` (gradients)
- **Success**: `green-600` for completed states
- **Blue**: `blue-600` for auto selection mode
- **Emerald**: `emerald-600` for manual mode
- **Backgrounds**: `bg-white`, `bg-muted`, `bg-gray-50`

### Typography
- **Headings**: `text-3xl font-bold` for main title
- **Subheadings**: `text-sm` for descriptions
- **Labels**: `text-sm font-medium`
- **Body**: `text-muted-foreground`

### Components
- Modal overlay with backdrop blur
- Rounded buttons with hover states
- Bordered selection cards
- Progress indicators with checkmarks
- Confirmation dialogs
- Summary panels with scrollable lists

### Layout
- Mobile-first responsive design
- Max-width container `max-w-4xl`
- Flexbox for alignment
- Grid layout for mode selection cards
- Scrollable lists for long content

## Testing Checklist

### Flow Navigation
- [ ] Click "Tournées" in menu → Route Planning Screen shows
- [ ] No active tournee → Empty state displays with "Create" button
- [ ] Click "Create Tournée" → Goes to Step 1 (Mode selection)
- [ ] Select mode → Goes to Step 2 (Selection)
- [ ] Click "Next" → Goes to Step 3 (Review)
- [ ] Click "Create" → Saves and returns to Routes
- [ ] Active tournee shows in Route Planning Screen

### Mode 1: Auto Selection
- [ ] Number picker shows 5, 10, 15, 20, 25 options
- [ ] Cannot select more than available families
- [ ] Preview list shows correct families (sorted by AI score)
- [ ] Can remove families from preview
- [ ] Removed count shows in summary
- [ ] Switching to manual mode shows confirmation
- [ ] Confirming clears selection and switches mode
- [ ] Canceling keeps selection and current mode

### Mode 2: Manual Selection
- [ ] Search input filters by name, city, governorate, reference
- [ ] Checkboxes work for selecting/deselecting families
- [ ] Summary panel shows count of selected families
- [ ] Can remove families from summary panel
- [ ] Removed families uncheck in list
- [ ] No duplicates in selection
- [ ] Switching to auto mode shows confirmation

### Review Step
- [ ] Summary stats show correct count
- [ ] Average score calculated correctly
- [ ] Total members summed correctly
- [ ] Families listed in order
- [ ] All fields populated (name, city, governorate, score)
- [ ] "Modify" button goes back to Step 2
- [ ] "Create" button disabled if no selection
- [ ] After creation, localStorage has tournee with:
  - [ ] familyIds array matches selected
  - [ ] families array full data
  - [ ] startTime is today
  - [ ] completedVisits is empty array

### State Management
- [ ] IDs used as source of truth (no duplicate issues)
- [ ] Selected families consistent across all steps
- [ ] No re-sorting after user confirms
- [ ] Data persists during step navigation
- [ ] Back button returns to previous step with data intact

### Error Handling
- [ ] Empty selection prevents continuation
- [ ] Invalid count shows error message
- [ ] API unavailable falls back to mocks silently
- [ ] Modal confirms critical action (mode switch)
- [ ] Validation errors display clearly

### Design Compliance
- [ ] Matches existing color palette
- [ ] Proper spacing and padding
- [ ] Responsive on mobile, tablet, desktop
- [ ] Icons consistent with system
- [ ] Typography hierarchy correct
- [ ] Modal backdrop blur working
- [ ] Buttons have proper hover states
- [ ] Loading states handled smoothly

## LocalStorage Schema

```typescript
// Active tournee
localStorage['active-tournee'] = {
  id: string,
  familyIds: string[], // IDs only (source of truth)
  families: Family[], // Full data for immediate use
  createdAt: ISO string,
  startTime: ISO string, // For today detection
  endTime: null | ISO string,
  completedVisits: string[], // Family IDs
  currentIndex: number,
  mode: 'auto' | 'manual'
}

// Completed tournees (history)
localStorage['completed-tournees'] = [
  { ...tournee, endTime: ISO string },
  ...
]
```

## Troubleshooting

### Issue: Nothing changes when clicking Tournées
**Solution**: 
- Verify `currentPage === 'routes'` in app/page.tsx
- Check that RoutePlanningScreen is imported and rendered
- Verify setCurrentPage('routes') is called from menu

### Issue: Creation screen doesn't show
**Solution**:
- Verify TourneeCreationScreen imported in app/page.tsx
- Check `currentPage === 'create-tournee'` condition
- Verify routing from RoutePlanningScreen button

### Issue: Families not loading
**Solution**:
- Check useFamilies hook returning data
- Verify mockFamilies.ts has 25 families
- Check console for API errors
- Confirm mock fallback working

### Issue: Selection lost when switching modes
**Solution**:
- This is by design - confirmation modal shows warning
- Clicking "Confirm" clears selection (intended)
- Clicking "Cancel" keeps selection (intended)

### Issue: Tournee not persisting
**Solution**:
- Verify localStorage.setItem is called in handleCreateTournee
- Check tournee object has all required fields
- Verify startTime format is ISO string
- Check Route Planning loads tournee on useEffect

## API Integration (When Ready)

```typescript
// In useFamilies hook, the API fetch is already implemented:
fetch('/api/families')
  .then(res => res.json())
  .then(data => {
    if (Array.isArray(data) && data.length > 0) {
      return data; // Use API data
    }
  })
  .catch(() => MOCK_FAMILIES) // Fallback to mocks
```

Just create the `/api/families` endpoint that returns array of Family objects, and it will automatically work without code changes!
