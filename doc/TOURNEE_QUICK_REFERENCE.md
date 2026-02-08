# Tournée Implementation - Quick Reference

## What Was Implemented

### ✅ Single Source of Truth (3.0)
- **File:** `data/mockFamilies.ts` contains all 25 families
- **Hook:** `useFamilies()` provides API-first with mock fallback
- **Status:** One canonical source, no duplication

### ✅ Auto-Selection Mode (3.1A)
- **Algorithm:** `autoSelectFamilies(families, count)` - Deterministic
- **Sort Order:** aiScore (desc) → status → id
- **Guarantee:** Same input = Same output always
- **Validation:** Prevents invalid counts
- **Feature:** User sees preview before confirming

### ✅ Manual Selection Mode (3.1B)
- **Search:** Works across name, ville, gouvernorat, address, reference
- **Selection:** Checkbox-based with visual feedback
- **Summary:** Panel shows selected count and list
- **Removal:** Trash icon removes individual families
- **Validation:** Prevents empty selection, no duplicates

### ✅ Safe Mode Switching (3.2)
- **Component:** `ConfirmModeSwitchModal`
- **Behavior:** Warns before clearing selection
- **Options:** "Annuler" (keep) / "Confirmer" (clear & switch)
- **Logic:** Only shows if selection exists

### ✅ Data Consistency (3.3)
- **Source of Truth:** `selectedFamilyIds: string[]` (IDs only)
- **Display:** `currentSelectedFamilies = mapFamilyIds(ids, families)`
- **Storage:** localStorage stores both IDs and full data
- **Validation:** `validateTourneeSelection()` checks integrity
- **Safety Check:** Review verifies count matches

### ✅ API Priority (3.4)
- **Priority:** Try API → Fallback to mocks
- **No Mixing:** Either all API or all mocks, never mixed
- **Source Flag:** `useFamilies()` returns source: 'api' | 'mock'

---

## Key Code Locations

### Hooks
```typescript
// Single families data source
import { useFamilies, autoSelectFamilies, mapFamilyIds, validateTourneeSelection } 
  from '@/hooks/use-families';

const { families, source, isLoading, error } = useFamilies();
const selected = autoSelectFamilies(families, 10);
const family = mapFamilyIds(['FAM001'], families);
const error = validateTourneeSelection(ids, families);
```

### Components
```typescript
// Main tournée creation screen
import { TourneeCreationScreen } from '@/components/tournee-creation-screen';

// Confirmation modal for mode switching
import { ConfirmModeSwitchModal } from '@/components/confirm-mode-switch-modal';
```

### Data
```typescript
// Single source of truth (25 families)
import { MOCK_FAMILIES, Family } from '@/data/mockFamilies';
```

---

## Fixed Routes & Navigation

### ✅ Route Protection
- `create-tournee` → Loads `TourneeCreationScreen`
- Back button → Returns to `routes` (route planning)
- Mode selection → Safe with confirmation modal

### ✅ Button Fixes
| Button | Route | Status |
|--------|-------|--------|
| "Créer une tournée" | → create-tournee | ✅ Correct |
| "Retour" | → routes | ✅ Correct |
| "Suivant" | → review step | ✅ Correct |
| "Modifier" | → select step | ✅ Correct |
| "Créer la tournée" | → save & routes | ✅ Correct |

### ✅ Data Flow
```
Page Load
  ↓ [auth check]
  ↓
Route Planning Screen
  ↓ [click "Créer une tournée"]
  ↓
Tournée Creation (Step 1: Mode)
  ↓ [select mode]
  ↓
Tournée Creation (Step 2: Selection)
  ↓ [auto/manual selection + confirm]
  ↓
Tournée Creation (Step 3: Review)
  ↓ [verify & create]
  ↓
Save to localStorage
  ↓
Redirect to Routes Page
```

---

## State Management

### Form Data Structure
```typescript
interface TourneeFormData {
  mode: 'auto' | 'manual';
  autoCount: number;
  selectedFamilyIds: string[];  // Source of truth
}
```

### Computed Values
```typescript
// Auto mode: Uses algorithm
const autoSelectedFamilies = useMemo(() => {
  return autoSelectFamilies(sortedFamilies, formData.autoCount);
}, [sortedFamilies, formData.autoCount]);

// Manual mode: Uses stored IDs
const currentSelectedFamilies = useMemo(() => {
  return mapFamilyIds(formData.selectedFamilyIds, families);
}, [formData.selectedFamilyIds, families]);

// What shows: Correct families for current mode
const currentSelected = formData.mode === 'auto' 
  ? autoSelectedFamilies 
  : currentSelectedFamilies;
```

---

## Validation Rules

### Empty Selection
```
Error: "Vous devez sélectionner au least une famille"
Prevention: "Suivant" button disabled when count = 0
```

### Duplicate Selection
```
Prevented by: Using string[] IDs with Set deduplication in mapFamilyIds
Error message: "Erreur: Duplicatas détectés dans la sélection"
```

### Over-selection in Auto Mode
```
Error: "Nombre demandé dépasse le nombre de familles disponibles."
Example: Requesting 30 when only 25 exist
```

### Invalid Family IDs
```
Error: "Erreur: Famille {id} n'existe pas"
Prevention: All IDs checked against available families
```

---

## Testing Scenarios

### Scenario 1: Deterministic Auto-Selection
```
1. Create tournee → Auto select 10
2. Note families: [FAM023, FAM003, FAM013, FAM006, FAM019, FAM011, FAM001, FAM021, FAM005, FAM022]
3. Go back and repeat
4. Verify: EXACT same families in EXACT same order
✅ Pass: Deterministic algorithm works
```

### Scenario 2: Manual Selection & Removal
```
1. Create tournee → Manual mode
2. Search "Tunis" → FAM001 appears
3. Click checkbox → Selected
4. Click trash icon → Removed
5. Error shows: "Vous devez sélectionner at least une famille"
✅ Pass: Removal and validation work
```

### Scenario 3: Mode Switching with Data Loss Warning
```
1. Auto select 5 families
2. Try to switch to Manual
3. Modal: "Changer le mode de sélection ?"
4. Click "Annuler" → Stay on auto, 5 still selected
5. Try again, click "Confirmer" → Switch to manual, 0 selected
✅ Pass: Confirmation modal works correctly
```

### Scenario 4: Complete Flow
```
1. Auto select 10 families
2. Proceed to review
3. Verify: All 10 show in review
4. Click "Créer la tournée"
5. Verify: Redirects to routes page
6. localStorage contains: { familyIds: [...], families: [...], ... }
✅ Pass: Full flow works end-to-end
```

---

## Performance

| Operation | Complexity | Status |
|-----------|-----------|--------|
| Sort families by algorithm | O(n log n) | Cached via useMemo |
| Map IDs to families | O(n) with Map | O(1) per lookup |
| Render family list | O(n) | Virtualized scrolling |
| Mode switch | O(1) | Instant |
| Validation | O(n) | Instant for 25 families |

---

## Files Changed/Created

### New Files (3)
1. `hooks/use-families.ts` - Unified families data hook
2. `components/confirm-mode-switch-modal.tsx` - Mode switching confirmation
3. `TOURNEE_IMPLEMENTATION.md` - Full documentation
4. `TOURNEE_QUICK_REFERENCE.md` - This file

### Modified Files (1)
1. `components/tournee-creation-screen.tsx` - Complete rewrite

### Unchanged Files
- `data/mockFamilies.ts` - Already perfect (single source)
- `app/page.tsx` - Routing already correct
- `app/context.tsx` - No changes needed

---

## Verification Checklist

Use this to verify all requirements are met:

- [x] Single source of truth: `data/mockFamilies.ts`
- [x] Hook for unified data: `useFamilies()`
- [x] API-first with fallback: `useFamilies()` implementation
- [x] Auto-selection algorithm: `autoSelectFamilies()`
- [x] Deterministic sorting: aiScore → status → id
- [x] Manual selection UI: Checkboxes, search, summary
- [x] Mode switching modal: Confirmation with warning
- [x] ID-based state: `selectedFamilyIds: string[]`
- [x] Data mapping: `mapFamilyIds()` function
- [x] Validation function: `validateTourneeSelection()`
- [x] Safety checks: Count verification in review
- [x] Error messages: French error messages in UI
- [x] No duplicates: Impossible with ID-based approach
- [x] Correct routing: All buttons go to correct routes
- [x] Full documentation: TOURNEE_IMPLEMENTATION.md

---

## Debugging Tips

### Check Auto-Selection Determinism
```javascript
// In browser console:
import { autoSelectFamilies } from '@/hooks/use-families';
import { MOCK_FAMILIES } from '@/data/mockFamilies';

const result = autoSelectFamilies(MOCK_FAMILIES, 10);
console.log(result.map(f => f.id)); // Should always be: [FAM023, FAM003, ...]
```

### Check ID Mapping
```javascript
import { mapFamilyIds } from '@/hooks/use-families';
import { MOCK_FAMILIES } from '@/data/mockFamilies';

const mapped = mapFamilyIds(['FAM001', 'FAM003'], MOCK_FAMILIES);
console.log(mapped.length); // Should be 2
console.log(mapped[0].name); // Should be "Famille Ben Ali"
```

### Check Selection State
```javascript
// In React DevTools:
// Look at TourneeCreationScreen state:
// formData.selectedFamilyIds should be string[]
// formData.mode should be 'auto' or 'manual'
```

---

## Support

If something doesn't work:
1. Check `TOURNEE_IMPLEMENTATION.md` for detailed explanation
2. Verify mock families exist: `data/mockFamilies.ts` should have 25 families
3. Check console for `[v0]` debug messages
4. Verify no API is set up (should use mock fallback)
5. Check localStorage: Open DevTools → Storage → localStorage
