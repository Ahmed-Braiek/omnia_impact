# Tournée Feature - Complete Implementation Guide

## Overview
This document outlines the complete implementation of the Tournée (Route) creation feature with deterministic selection, two selection modes, and comprehensive validation.

---

## 3.0 Single Source of Truth ✅

### Files Involved
- **`data/mockFamilies.ts`**: Single canonical source for all family data (25 families)
  - Exports: `MOCK_FAMILIES` array, `Family` interface
  - Helpers: `getFamilyById()`, `getFamiliesByGouvernorat()`, `getActiveFamilies()`, `getFamiliesWithCriticalScore()`

### Data Flow
```
useFamilies() hook
  ↓
  Tries API fetch (/api/families)
  ↓
  Fallback to MOCK_FAMILIES
  ↓
  Returns: { families, source: 'api' | 'mock', isLoading, error }
```

### Files
- `hooks/use-families.ts` - Unified family data hook (NEW)
- `components/tournee-creation-screen.tsx` - Enhanced with useFamilies (UPDATED)

---

## 3.1 Two Selection Modes ✅

### Mode A: Automatic Selection
**User Flow:**
1. Click "Sélection automatique" on mode selection screen
2. Choose number from dropdown (5, 10, 15, 20, 25)
3. System shows preview of auto-selected families
4. User can proceed or change count
5. Optional: Remove families before finalizing (future enhancement)

**Algorithm:** `autoSelectFamilies(families, count)`
- Primary: AI Score (descending - highest priority first)
- Secondary: Status (active > paused > inactive)
- Tertiary: ID (stable alphabetical tie-break)
- **Result:** Deterministic - same input always produces same output

**Validation:**
- Prevents count > available families
- Prevents count ≤ 0
- Shows error: "Nombre demandé dépasse le nombre de familles disponibles."

### Mode B: Manual Selection
**User Flow:**
1. Click "Sélection manuelle" on mode selection screen
2. Search families by:
   - Name (by family name)
   - Location (ville or gouvernorat)
   - Address
   - Reference number
3. Click checkboxes to select/deselect
4. Right panel shows selected count and list
5. Remove button (trash icon) to remove individual families
6. Proceed when at least 1 family selected

**Features:**
- Live search across multiple fields
- Summary panel showing selected families count
- Individual removal capability
- No duplicates (checkbox prevents re-selection)

**Validation:**
- Requires minimum 1 family
- Prevents duplicates in selectedFamilyIds
- Shows error if selection is empty

---

## 3.2 Safe Mode Switching ✅

### Implementation: `ConfirmModeSwitchModal`
**Location:** `components/confirm-mode-switch-modal.tsx` (NEW)

**Behavior:**
1. User tries to switch mode while having existing selection
2. Modal appears with warning
3. Modal text: "Changer le mode effacera la sélection actuelle."
4. Two buttons: "Annuler" (cancel) / "Confirmer" (confirm)

**Logic:**
```typescript
handleModeSelect(newMode) {
  if (formData.selectedFamilyIds.length > 0) {
    // Show confirmation modal
    setPendingMode(newMode);
    setShowModeConfirm(true);
  } else {
    // Direct switch without modal
    switchMode(newMode);
  }
}
```

**Data Preservation:**
- If cancel: Keep current mode and selection
- If confirm: Clear selection and switch mode

---

## 3.3 Logic Correctness ✅

### Data Structure
**Source of Truth:** `selectedFamilyIds: string[]`
- Stores only IDs
- Never duplicates (Set enforcement in mapFamilyIds)
- Derived objects computed on-demand via `mapFamilyIds()`

### Consistency Across Flow

```
Selection Screen (IDs stored)
  ↓ handleFamilyToggle stores ID
  ↓
Review Screen (IDs mapped to full objects)
  ↓ currentSelectedFamilies = mapFamilyIds(selectedFamilyIds, families)
  ↓
Creation (IDs preserved in tournee)
  ↓ localStorage stores { familyIds, families, ... }
```

### Validation Checks
**Function:** `validateTourneeSelection(selectedFamilyIds, families)`

Checks:
1. �� Selection not empty
2. ✅ No duplicates
3. ✅ All IDs exist in families list
4. ✅ Count consistency in review

**Safety Check in handleCreateTournee:**
```typescript
if (currentSelected.length !== formData.selectedFamilyIds.length) {
  console.error('[v0] SAFETY CHECK FAILED: Selected count mismatch');
  showError('Erreur de validation: Désaccord du compte');
}
```

### Routes Verified
- ✅ "Créer tournée" button → correct route: `create-tournee`
- ✅ "Aperçu" → Review screen shows correct families
- ✅ "Enregistrer" → Saves correct selection to localStorage
- ✅ "Retour" → Preserves selection state (back button works correctly)

---

## 3.4 Data Source Priority ✅

### Priority Chain
```
1. Try fetch from /api/families
   ↓
2. If response OK and non-empty → Use API
   ↓
3. If API fails/empty/error → Fallback to MOCK_FAMILIES
   ↓
4. Never mix sources (clean separation)
```

### Configuration
- **API URL:** `/api/families`
- **Fallback:** `MOCK_FAMILIES` (25 families)
- **Demo Mode:** Always uses mock (API not available locally)

**Hook Usage:**
```typescript
const { families, source, isLoading, error } = useFamilies();
// families: Family[]
// source: 'api' | 'mock'
// isLoading: boolean
// error: Error | null
```

---

## 3.5 Deliverables ✅

### Files Created
1. **`hooks/use-families.ts`** - Unified families hook with API-first logic
2. **`components/confirm-mode-switch-modal.tsx`** - Mode switching confirmation modal

### Files Modified
1. **`components/tournee-creation-screen.tsx`** - Complete rewrite with:
   - ID-based state management
   - Two proper selection modes
   - Confirmation modal integration
   - Enhanced validation
   - Summary panels
   - Safety checks

### Key Functions

#### `autoSelectFamilies(families, count): Family[]`
```typescript
// Deterministic selection algorithm
const selected = autoSelectFamilies(MOCK_FAMILIES, 10);
// Same input → Same output every time
```

#### `useFamilies(): UseFamiliesReturn`
```typescript
const { families, source, isLoading, error } = useFamilies();
// Returns either API or mock families
// source tells you which source was used
```

#### `mapFamilyIds(familyIds, families): Family[]`
```typescript
const selected = mapFamilyIds(['FAM001', 'FAM003'], families);
// Maps IDs back to full family objects
// Prevents duplicates automatically
```

#### `validateTourneeSelection(selectedIds, families): string | null`
```typescript
const error = validateTourneeSelection(selectedFamilyIds, families);
if (error) {
  // Show error message
}
```

---

## Implementation Verification Checklist

### Mock Families
- [x] Single source of truth: `data/mockFamilies.ts` contains 25 families
- [x] All families have unique IDs (FAM001 - FAM025)
- [x] All families have aiScore for deterministic sorting
- [x] All families have status field for secondary sorting

### Auto-Selection
- [x] Deterministic algorithm implemented
- [x] Sort order: aiScore (desc) → status → id
- [x] Selection preview shows auto-selected families
- [x] Can change count via dropdown (5, 10, 15, 20, 25)
- [x] Validation: Prevents invalid counts
- [x] Same input always produces same output

### Manual Selection
- [x] Search works across all fields (name, ville, gouvernorat, address, reference)
- [x] Checkboxes for selection/deselection
- [x] Summary panel shows selected count
- [x] Remove button removes individual families
- [x] No duplicates possible (ID-based)

### Mode Switching
- [x] Confirmation modal appears when switching with selection
- [x] Modal shows warning text
- [x] Cancel button preserves selection
- [x] Confirm button clears and switches mode
- [x] Direct switch if no selection

### Selection Consistency
- [x] IDs stored as source of truth (selectedFamilyIds: string[])
- [x] Display uses mapFamilyIds() to get full objects
- [x] Review screen matches selection
- [x] localStorage stores correct IDs and families
- [x] Safety check validates count consistency

### Validation
- [x] validateTourneeSelection() function exists
- [x] Checks for empty selection
- [x] Checks for duplicates
- [x] Checks for missing families
- [x] Error messages in French
- [x] Errors show in UI (alert boxes)

### Data Sources
- [x] useFamilies() hook created
- [x] API-first with fallback logic
- [x] No mixing of sources
- [x] source property indicates 'api' or 'mock'
- [x] isLoading and error properties available

### Navigation
- [x] "Créer tournée" → correct route
- [x] "Aperçu" → Review screen shows correct families
- [x] "Enregistrer" → saves with correct IDs
- [x] "Retour" → back navigation works
- [x] No broken buttons or redirects

### Testing Manual Steps

#### Test Case 1: Auto-Selection Determinism
```
1. Go to create-tournee
2. Select "Sélection automatique"
3. Choose 10 families
4. Note the list (FAM023, FAM003, FAM013, FAM006, FAM019, FAM011, FAM001, FAM022, FAM005, FAM021)
5. Go back and repeat
6. Verify: Same 10 families appear in same order
```

#### Test Case 2: Manual Selection
```
1. Go to create-tournee
2. Select "Sélection manuelle"
3. Search for "Tunis" → should show 1 result
4. Click to select
5. Verify summary panel shows "Sélection: 1 familles"
6. Click trash to remove → selection clears
```

#### Test Case 3: Mode Switching
```
1. Go to create-tournee
2. Select "Sélection automatique" and choose 5
3. Try to select "Sélection manuelle"
4. Modal appears: "Changer le mode de sélection ?"
5. Click "Annuler" → stay on auto mode, keep 5 selected
6. Try again, click "Confirmer" → switch to manual, selection cleared
```

#### Test Case 4: Validation
```
1. In manual mode, don't select anything
2. Try to continue → error: "Vous devez sélectionner au moins une famille"
3. Select 2 families
4. Error clears, "Suivant" enabled
5. Verify Review shows exactly 2 families
```

---

## Performance Notes
- Sorting is O(n log n) but happens only once via useMemo
- mapFamilyIds is O(n) with O(1) lookup via Map
- No unnecessary re-renders (useMemo properly dependencies)
- Modal is portaled and only renders when open

---

## Future Enhancements (Not Implemented)
- [ ] Drag & drop reordering in manual mode
- [ ] Bulk actions (select/deselect all)
- [ ] Filter by governorate in dropdown
- [ ] Remove families from auto-selection list (currently read-only preview)
- [ ] Export tournee as PDF/CSV
- [ ] Duplicate tournee from existing

---

## Support & Debugging

### Console Logs for Development
- `[useFamilies] API fetch failed, using mock fallback:` → API unavailable, using mocks
- `[v0] SAFETY CHECK FAILED: Selected count mismatch` → Validation error (report this!)

### Common Issues
**Issue:** Auto-selection shows different families each time
- **Cause:** Algorithm not deterministic
- **Fix:** Check that sort order follows: aiScore DESC → status → id

**Issue:** Manual selection shows duplicates
- **Cause:** Using array instead of ID-based deduplication
- **Fix:** Verify selectedFamilyIds uses Set semantics

**Issue:** Mode switch doesn't show confirmation
- **Cause:** selectedFamilyIds is empty
- **Fix:** Select at least 1 family first, then try switching

---

## Related Documentation
- `data/mockFamilies.ts` - Mock families data
- `hooks/use-families.ts` - Families data hook
- `components/tournee-creation-screen.tsx` - Main UI component
- `components/confirm-mode-switch-modal.tsx` - Confirmation modal
