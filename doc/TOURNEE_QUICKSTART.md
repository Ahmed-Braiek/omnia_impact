# Tournée Feature - Quick Start (Test in 2 Minutes)

## What to Test

The **complete redesign** fixes the issue where clicking "Tournées" did nothing. Now the entire flow is designed to match the UI/UX system.

## Test Flow

### Step 1: Login
- Open the app
- Login with any credentials (or use demo account)

### Step 2: Navigate to Tournées
- Look for **"Tournées / Routes"** in the sidebar (Desktop) or bottom menu (Mobile)
- Click it
- **EXPECTED**: Empty state screen appears with:
  - Hero section: "Aucune tournée active"
  - "Créer une tournée" button
  - 3 feature cards below

### Step 3: Create Tournée - Mode Selection
- Click **"Créer une tournée"** button
- **EXPECTED**: Goes to Step 1 - Mode Selection
- Two options visible:
  - "Sélection automatique" (blue icon)
  - "Sélection manuelle" (emerald icon)
- Click **"Sélection automatique"**

### Step 4: Select Families (Auto Mode)
- **EXPECTED**: Shows Step 2 - Selection
- Dropdown with number options (5, 10, 15, 20, 25)
- Select **"5 familles"**
- **EXPECTED**: Preview section shows 5 families (Ben Ali, Trabelsi, Saïdi, etc.)
- **TIP**: Families sorted by AI score (highest priority first)
- Click **"Continuer"** button

### Step 5: Review Selection
- **EXPECTED**: Shows Step 3 - Review
- Summary stats at top (Count: 5, Avg Score, Total Members)
- List of 5 families below
- Click **"Créer la tournée"**

### Step 6: Verify Active Tournée
- **EXPECTED**: Back on Routes page
- **NEW**: Active tournée banner shows at top
- Progress bar visible (0% completed)
- "Reprendre" and "Annuler" buttons
- List of families with visit status

## What's Different (Before vs After)

### BEFORE (Issue)
- Click "Tournées" → Nothing visible happens
- No way to create tournée
- Dead feature

### AFTER (Fixed)
- Click "Tournées" → Beautiful empty state
- Clear "Create" button with features overview
- 3-step wizard with validation
- Active tournée tracking
- localStorage persistence
- Proper error messages

## Design Elements You'll Notice

✅ **Color System**
- Primary blue for main actions
- Green for success states
- Emerald for manual mode
- Proper contrast and hierarchy

✅ **Typography**
- Large bold headings
- Clear subtext descriptions
- Form labels and hints
- Error messages in red

✅ **Spacing**
- Generous padding in cards
- Clear visual sections
- Proper gap between elements

✅ **Interactive Elements**
- Buttons with hover states
- Checkboxes for selection
- Modal with backdrop blur
- Smooth transitions

✅ **Responsive Layout**
- Looks good on mobile
- Proper desktop sidebar
- Touch-friendly buttons
- Scrollable lists

## Test Mode Switching (Bonus)

1. In Step 2 (Select families mode), click **"Sélectionner les familles"** button
2. **EXPECTED**: Confirmation modal appears
   - Warning: "Changer le mode effacera la sélection actuelle"
   - "Annuler" and "Confirmer" buttons
3. Click **"Confirmer"**
4. **EXPECTED**: Selection cleared, switched to manual mode
5. Search input visible
6. Full family list with checkboxes

## Test Manual Mode

1. Start fresh: Home → Tournées → Create Tournée
2. Choose **"Sélection manuelle"** mode
3. Search for **"Ben Ali"** in search box
4. Check the checkbox next to the family
5. Search for **"Trabelsi"** and select
6. You should see a summary panel showing 2 families selected
7. Click **"Continuer"**
8. Review shows your 2 selected families
9. Create the tournée

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Nothing happens when clicking Tournées | Refresh browser, clear localStorage |
| Empty state doesn't show | Check console for errors, verify mockFamilies loaded |
| Families not appearing in list | Check that use-families hook is imported |
| Modal doesn't appear | Verify confirm-mode-switch-modal.tsx exists |
| Creation doesn't save | Check localStorage in dev tools (F12 → Application) |

## Files You Changed

1. ✏️ `/components/route-planning-screen.tsx` - Added empty state + list view
2. ✏️ `/components/tournee-creation-screen.tsx` - Redesigned with steps
3. 🆕 `/hooks/use-families.ts` - Data layer
4. 🆕 `/components/confirm-mode-switch-modal.tsx` - Safety modal
5. 📖 `/TOURNEE_FLOW_GUIDE.md` - Complete testing guide
6. 📖 `/TOURNEE_IMPLEMENTATION_FINAL.md` - Architecture overview
7. 📖 `/TOURNEE_QUICKSTART.md` - This file

## Check localStorage (Debug)

Open DevTools (F12) and run:
```javascript
JSON.parse(localStorage.getItem('active-tournee'))
```

Should show:
```json
{
  "id": "tournee-1234567890",
  "familyIds": ["FAM001", "FAM002", ...],
  "families": [...full family objects...],
  "startTime": "2024-02-07T...",
  "completedVisits": [],
  "currentIndex": 0,
  "mode": "auto"
}
```

## Success Criteria

✅ You can navigate from menu to Tournées
✅ Empty state shows with features overview
✅ "Create Tournée" button works
✅ Mode selection shows both options
✅ Auto mode: Can pick count and see preview
✅ Manual mode: Can search and select families
✅ Mode switch shows confirmation
✅ Review shows correct data
✅ Creation saves to localStorage
✅ Back on Routes shows active tournée
✅ Everything matches design system

## Next: Full Testing

For comprehensive testing with all scenarios, see:
**`/TOURNEE_FLOW_GUIDE.md`** (Complete checklist with 40+ test cases)

## Questions?

Check these docs in order:
1. `TOURNEE_QUICKSTART.md` (you are here) - 2 minute test
2. `TOURNEE_FLOW_GUIDE.md` - Detailed testing guide
3. `TOURNEE_IMPLEMENTATION_FINAL.md` - Architecture details
