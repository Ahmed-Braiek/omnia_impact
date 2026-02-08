# Tournée Redesign & Dual Selection Modes

## Overview

The Tournée system has been completely redesigned to:
- Match platform design and visual consistency
- Implement two intuitive selection modes
- Use all 25 mock families from the data source
- Fix logic issues and ensure deterministic selection
- Provide clear navigation and state management

## New Component

**File**: `components/tournee-creation-screen.tsx` (465 lines)

A complete 3-step workflow for creating tournées:

### Step 1: Mode Selection
User chooses between two distinct selection approaches:
- **Automatic Selection** - System picks families by priority score
- **Manual Selection** - User searches and selects manually

### Step 2: Selection
Depending on chosen mode:
- **Auto Mode**: Choose number of families (5, 10, 15, 20, 25)
- **Manual Mode**: Search and checkbox-select individual families

### Step 3: Review
Preview all selected families before committing, showing:
- Sequential numbering
- Family names and locations
- Member count
- AI priority score
- Total family count

## Selection Mode Details

### Mode 1: Automatic Selection (Deterministic)

```
Feature: Automatic Family Selection
- User selects number: 5, 10, 15, 20, or 25
- System auto-selects top N families by AI score
- Selection is CONSISTENT (same families selected each time for same count)
- User can review selection
- User cannot skip selection to manual (must change mode)
```

**Example**:
- User selects "10 families"
- System selects top 10 by AI score (85+, 82+, 80+, etc.)
- Order: FAM001 (score 85), FAM002 (score 84), ..., FAM010 (score 76)
- Same 10 families selected if user refreshes page and creates new tour

**Implementation**:
```typescript
const sortedFamilies = useMemo(() => {
  return [...MOCK_FAMILIES].sort((a, b) => b.aiScore - a.aiScore);
}, []);

const autoSelectedFamilies = useMemo(() => {
  return sortedFamilies.slice(0, formData.autoCount);
}, [sortedFamilies, formData.autoCount]);
```

### Mode 2: Manual Selection (User Control)

```
Feature: Manual Family Selection
- Searchable list of all 25 families
- Checkbox selection (can select 1 to 25)
- Search by: name, town, reference number
- Shows: family name, town, ref number, AI score
- Counter: "Selected: X/25"
- Cannot proceed with 0 families
```

**Example**:
- User searches "Tunis"
- 8 families in Tunis displayed
- User checks 5 families
- Count shows "Selected: 5/25"
- User can add more or proceed

**Implementation**:
```typescript
const filteredFamilies = useMemo(() => {
  const query = searchQuery.toLowerCase();
  return sortedFamilies.filter(
    (f) =>
      f.name.toLowerCase().includes(query) ||
      f.ville.toLowerCase().includes(query) ||
      f.referenceNumber.toLowerCase().includes(query)
  );
}, [sortedFamilies, searchQuery]);
```

## Mode Switching Logic

**Critical Behavior**: Switching modes clears current selection

```typescript
const handleModeSelect = (mode: SelectionMode) => {
  setFormData((prev) => ({
    ...prev,
    mode,
    selectedFamilies: [], // ← CLEARS selection when switching
  }));
  setStep('select');
};
```

**User Experience**:
1. User starts auto mode, selects 10 families
2. User decides to switch to manual mode
3. Previous selection (10 families) is discarded
4. User starts fresh with empty manual selection

**Validation Rule**: Cannot create tournée with 0 families
```typescript
const canContinue = currentSelected.length > 0; // Validates before Step 3
```

## Data Consistency

### Single Source of Truth
```typescript
import { MOCK_FAMILIES, Family } from '@/data/mockFamilies';

// Always use MOCK_FAMILIES for:
// - Selecting families
// - Sorting by score
// - Filtering by location
// - Building tournée
```

### No Random Selection
- Selection is deterministic
- Same input → same output every time
- Sorted by aiScore (stable sort)
- No randomness or shuffling

### All 25 Families Available
- Every family in MOCK_FAMILIES is selectable
- Both auto (up to 25) and manual (all 25) support full pool
- UI validates cannot exceed available count

## Integration with Existing System

### Route Flow
```
Menu: "Tournées" → RoutePlanningScreen
  ↓
Button: "Nouvelle tournée" → TourneeCreationScreen
  ↓
Step 1: Select mode (auto/manual)
  ↓
Step 2: Make selection
  ↓
Step 3: Review
  ↓
Create button → localStorage saves tournée → RoutePlanningScreen shows active tournée
```

### Data Storage
```typescript
const tournee = {
  id: `tournee-${Date.now()}`,
  families: currentSelected, // Array of Family objects
  createdAt: new Date().toISOString(),
  completedVisits: [],
  currentIndex: 0,
};

localStorage.setItem('active-tournee', JSON.stringify(tournee));
```

### Navigation
```typescript
// Create new tournée
Button("Nouvelle tournée") → setCurrentPage('create-tournee')

// View routes
RoutePlanningScreen displays active tournée from localStorage

// Go to dashboard
Back button → setCurrentPage('dashboard')
```

## UI Design Consistency

### Colors & Styling
- Blue 50/600 for auto mode (system-driven)
- Emerald 50/600 for manual mode (user-driven)
- Matches platform color scheme
- High contrast text on backgrounds

### Layout
- Mobile: Single column, stacked
- Desktop: Full width up to max-w-4xl
- Responsive grid for mode selection (2 cols on desktop)
- Smooth transitions

### Components Used
- Platform's Button component
- Platform's Input component
- Custom controlled dropdowns (no external libs)
- Card-style containers with borders

## Error Handling

### Validation Rules
1. **Mode required**: Cannot skip mode selection
2. **At least 1 family**: Cannot proceed with empty selection
3. **No duplicates**: Manual selection prevents selecting same family twice
4. **Count limits**: Auto mode validates 5-25 range
5. **Data integrity**: All selected families in review exactly match selection

### Error Messages
- "Veuillez sélectionner un nombre" (if auto count invalid)
- "Sélectionnez au least une famille" (if manual empty)
- "Le nombre dépasse le nombre disponible" (if count > 25)

## Accessibility

### Keyboard Navigation
- Tab through entire form
- Space/Enter to toggle selections
- Focus visible on all buttons
- Logical tab order (top→bottom, left→right)

### Screen Reader Support
- Semantic HTML (buttons, inputs)
- ARIA labels on all controls
- Status updates announced (counter)
- Dropdown toggle state (aria-pressed)

### Language Support
- All UI in French
- Supports RTL for Arabic
- Multilingual family data preserved

## Testing Checklist

### Mode 1 - Automatic Selection
- [ ] Click "Sélection automatique" button
- [ ] See dropdown with options: 5, 10, 15, 20, 25
- [ ] Select "10"
- [ ] See "Familles sélectionnées automatiquement:" list
- [ ] Count shows exactly 10 families
- [ ] Families sorted by AI score (descending)
- [ ] Click "Suivant" → proceeds to Step 3
- [ ] Review shows same 10 families in same order

### Mode 2 - Manual Selection
- [ ] Click "Sélection manuelle" button
- [ ] See searchable list of 25 families
- [ ] Type "Tunis" → filtered list shows only Tunis families
- [ ] Checkboxes toggle family selection
- [ ] Counter updates in real-time
- [ ] Click "Suivant" with 0 selected → button disabled
- [ ] Select 5 families → can proceed
- [ ] Review shows selected families in order selected

### Review & Creation
- [ ] All modes: Review shows correct families
- [ ] All modes: Family count matches selection
- [ ] All modes: Numbers 1, 2, 3... shown
- [ ] All modes: "Créer la tournée" saves to localStorage
- [ ] All modes: Redirect to RoutePlanningScreen
- [ ] Active tournée shows selected families

### Data Integrity
- [ ] Auto 10 families → always same 10 when recreated
- [ ] Manual selection → no duplicates
- [ ] Mode switch → clears previous selection
- [ ] Cannot create with 0 families
- [ ] Cannot exceed 25 families

### Navigation
- [ ] Back button on each step works correctly
- [ ] Back from Step 3 → returns to Step 2 with selection preserved
- [ ] Back from Step 2 → returns to Step 1 with mode preserved
- [ ] Back from Step 1 → returns to RoutePlanningScreen

## Files Changed/Added

### New Files
- `components/tournee-creation-screen.tsx` (465 lines)

### Modified Files
- `app/page.tsx` - Added routing for 'create-tournee'
- `components/route-planning-screen.tsx` - Added "Nouvelle tournée" button

### No Changes Needed
- `data/mockFamilies.ts` - Already has all 25 families
- `services/packs-service.ts` - No changes
- Database/APIs - No backend changes required

## Performance

- Sorting is memoized (only on MOCK_FAMILIES change)
- Filtering is memoized (only on query change)
- No external API calls
- All data in-memory
- Fast mode switching
- Responsive UI updates

## Future Enhancements (Optional)

1. **Reorder families in review** (drag & drop)
2. **Save tournée templates** (favorite selections)
3. **Bulk actions** (select all, deselect all)
4. **Filters** (by priority, location, size)
5. **Export tournée** (PDF, CSV)
6. **Tournée history** (view past selections)
7. **Smart suggestions** (system recommends families based on availability)

## Summary

✅ **Automatic Mode**: Deterministic, score-based, fast
✅ **Manual Mode**: User control, searchable, flexible
✅ **Data Consistency**: All 25 families, single source of truth
✅ **Logic Correctness**: No duplicates, proper validation
✅ **UI Consistency**: Matches platform design
✅ **Accessibility**: Keyboard & screen reader friendly
✅ **No Backend Changes**: localStorage-based implementation
