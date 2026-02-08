# Tournée Feature - Test Checklist

## Pre-Flight Checks

### Application Starts
- [ ] App loads without errors
- [ ] No console errors on page load
- [ ] Can login and navigate to dashboard
- [ ] "Créer une tournée" button visible in routes page

---

## Test Case 1: Auto-Selection Mode

### Setup
- [ ] Navigate to routes page
- [ ] Click "Créer une tournée" or "Créer un tournée"
- [ ] System shows mode selection screen

### Mode Selection
- [ ] "Sélection automatique" button visible
- [ ] Click it → proceeds to auto-selection screen
- [ ] Title shows "Sélectionner le nombre de familles"

### Count Selection
- [ ] Dropdown shows: 5, 10, 15, 20, 25
- [ ] Default is 5
- [ ] Click each option → Selection updates immediately
- [ ] Family preview updates after each selection

### Family Preview
- [ ] Shows families sorted by AI score (highest first)
- [ ] Number shown matches selected count
- [ ] Each family shows: Name, City, Score
- [ ] Families are identical if you refresh/reopen (deterministic)

### Validation
- [ ] When count is valid: "Suivant" button enabled
- [ ] Can proceed to review

---

## Test Case 2: Manual Selection Mode

### Setup
- [ ] Navigate to mode selection screen
- [ ] Click "Sélection manuelle"
- [ ] Title shows "Sélectionner les familles"

### Search Functionality
- [ ] Search box accepts input
- [ ] Searching "Tunis" → shows 1 family
- [ ] Searching "Ben Ali" → shows Famille Ben Ali
- [ ] Searching "75" → shows families from Gafsa region
- [ ] Searching "Sfax" → shows families from Sfax region
- [ ] Search is case-insensitive
- [ ] Clear search → shows all families

### Family List
- [ ] All families appear when no search
- [ ] Each family has checkbox (unchecked by default)
- [ ] Family shows: Name, City, Gouvernorat, Reference, Score

### Selection
- [ ] Click checkbox → family highlighted in green
- [ ] Check mark appears in checkbox
- [ ] Selected count updates at top: "Sélectionnées: X/25"
- [ ] Can select multiple families
- [ ] Can deselect by clicking again

### Selection Summary Panel
- [ ] Appears when at least 1 family selected
- [ ] Shows "Sélection (X familles):" header
- [ ] Lists all selected families
- [ ] Each selected family has trash icon
- [ ] Trash icon is visible and clickable

### Removal
- [ ] Click trash icon → family removed from selection
- [ ] Summary panel updates
- [ ] Selection count decrements
- [ ] Previously selected family becomes deselected in main list

### Validation
- [ ] When selection empty: "Suivant" button disabled
- [ ] When selection > 0: "Suivant" button enabled

---

## Test Case 3: Mode Switching

### Setup
- [ ] Navigate to auto-selection screen
- [ ] Select 10 families
- [ ] Proceed to review (don't click Suivant yet)
- [ ] Go back to selection screen

### No Selection Confirmation
- [ ] Mode buttons still visible
- [ ] If selection is 0, switching should be instant (no modal)

### With Selection Confirmation
- [ ] Back to selection with 10 families selected
- [ ] Try to click other mode button
- [ ] Modal appears with warning message
- [ ] Modal shows: Title, warning text, "Annuler" and "Confirmer" buttons

### Modal Cancel
- [ ] Click "Annuler" button → modal closes
- [ ] Still on same mode (auto)
- [ ] 10 families still selected
- [ ] No data lost

### Modal Confirm
- [ ] Click "Confirmer" button → modal closes
- [ ] Mode switches (auto → manual or vice versa)
- [ ] Selection cleared (shows 0/25 or 0 in dropdown)
- [ ] Previous families no longer selected

---

## Test Case 4: Review Screen

### From Auto-Selection
- [ ] Click "Suivant" with 10 auto-selected families
- [ ] Review shows "Aperçu de la tournée"
- [ ] Shows: 10 families selected
- [ ] Summary stats show:
  - [ ] Families count: 10
  - [ ] Average score: ~78
  - [ ] Total members: (sum of all members)
- [ ] Each family shows number (1, 2, 3...)
- [ ] Families appear in SAME order as preview

### From Manual Selection
- [ ] Click "Suivant" with 5 manually selected families
- [ ] Review shows exactly those 5 families
- [ ] Order matches selection order (or sorted by score if re-sorted)

### Review Family Details
- [ ] Each family shows:
  - [ ] Name
  - [ ] City
  - [ ] Gouvernorat
  - [ ] Number of members
  - [ ] Reference number
  - [ ] Score badge (blue)

### Buttons
- [ ] "Modifier" button → goes back to selection screen
  - [ ] Selection is preserved
  - [ ] Can add/remove more families
  - [ ] Can return to review with updated list

- [ ] "Créer la tournée" button → saves and redirects
  - [ ] No error if clicked
  - [ ] Redirects to routes page
  - [ ] localStorage contains the tournee data

---

## Test Case 5: Data Persistence

### localStorage Verification
- [ ] Open DevTools → Application → localStorage
- [ ] After creating tournee, check 'active-tournee' key
- [ ] Should contain JSON with:
  - [ ] `familyIds`: Array of strings (e.g., ["FAM001", "FAM003"])
  - [ ] `families`: Array of full family objects
  - [ ] `createdAt`: ISO date string
  - [ ] `id`: Unique tournee ID
  - [ ] `mode`: 'auto' or 'manual'

### Data Accuracy
- [ ] Stored family IDs match what was selected
- [ ] Family count matches selected count
- [ ] No duplicate IDs in array
- [ ] All IDs exist in mock families

---

## Test Case 6: Error Handling

### Empty Selection
- [ ] Manual mode, don't select anything
- [ ] Try to click "Suivant" → button disabled or shows error
- [ ] Error message: "Vous devez sélectionner at least une famille"

### No Families Available
- [ ] Create mock situation where families = []
- [ ] Should show error, not crash
- [ ] Error message in French

### Invalid Count in Auto Mode
- [ ] Try to select 30 when only 25 available
- [ ] Option grayed out or doesn't appear
- [ ] Can't proceed with invalid count

---

## Test Case 7: Accessibility

### Keyboard Navigation
- [ ] Tab through all buttons and inputs
- [ ] Tab order is logical (left to right, top to bottom)
- [ ] Can select via Enter/Space key

### Screen Reader (if available)
- [ ] Buttons have proper labels
- [ ] Form inputs have associated labels
- [ ] Modal announces as alert/dialog
- [ ] Error messages are announced

### RTL (Arabic)
- [ ] Switch language to Arabic
- [ ] Layout flips correctly (text right-aligned)
- [ ] Buttons still clickable
- [ ] Modal still functions

---

## Test Case 8: Edge Cases

### Single Family Selection
- [ ] Select just 1 family manually
- [ ] Proceed to review
- [ ] Shows "1 famille sélectionnée"
- [ ] Can create tournee with 1 family

### Maximum Selection
- [ ] Auto-select 25 families
- [ ] Proceed to review
- [ ] Shows all 25
- [ ] Can create tournee

### Duplicate Prevention
- [ ] Select family, deselect, select again
- [ ] No duplicate in selection list
- [ ] Count remains 1

### Search No Results
- [ ] Search "ZZZZZZZZZ"
- [ ] No families appear
- [ ] Shows: "Aucune famille trouvée"
- [ ] Can clear search to show all again

---

## Test Case 9: Cross-Browser/Device

### Desktop (Chrome/Firefox/Safari)
- [ ] All tests pass
- [ ] Layout looks good
- [ ] Buttons responsive

### Mobile (iOS Safari/Chrome)
- [ ] Layout responsive
- [ ] Buttons easily tappable
- [ ] Modals fit on screen
- [ ] Scrolling works for long lists

### Tablet
- [ ] Two-column layout if implemented
- [ ] Touch events work properly

---

## Test Case 10: Performance

### Large List Performance
- [ ] Rendering 25 families is instant
- [ ] Search with 1000+ families (if mocked)
- [ ] No lag when filtering
- [ ] No memory leaks (check DevTools)

### Sorting Performance
- [ ] Auto-selection with 10,000 families (if mocked)
- [ ] Should complete < 1 second
- [ ] No browser freeze

---

## Test Case 11: Navigation Integrity

### Back Button Journey
1. [ ] Start at routes page
2. [ ] Click "Créer tournée" → create-tournee
3. [ ] Select mode → select step
4. [ ] Make selection → proceed
5. [ ] Go to review → review step
6. [ ] Click "Modifier" → back to select
7. [ ] Click "Précédent" → back to mode
8. [ ] Click "Retour" → back to routes page

### URL/Route Consistency (if applicable)
- [ ] Routes page URL: `/routes` or correct path
- [ ] Create page URL: correct path
- [ ] Back buttons navigate correctly
- [ ] No "404 Not Found" errors

---

## Sign-Off Checklist

Before declaring complete:

### Code Quality
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] All imports resolve
- [ ] No unused imports
- [ ] Code follows project patterns

### Documentation
- [ ] TOURNEE_IMPLEMENTATION.md complete
- [ ] TOURNEE_QUICK_REFERENCE.md complete
- [ ] This checklist complete
- [ ] Inline comments where needed

### Functionality
- [ ] All 3 steps work
- [ ] Both selection modes functional
- [ ] Mode switching safe
- [ ] Data persists correctly
- [ ] Navigation works

### Validation
- [ ] Empty selection prevented
- [ ] Duplicates impossible
- [ ] Count consistency verified
- [ ] All errors in French
- [ ] Safety checks active

### Test Results
- [ ] Auto-selection deterministic
- [ ] Manual selection accurate
- [ ] Mode switching safe
- [ ] Review shows correct data
- [ ] localStorage contains correct data

---

## Final Verification

Run through this final flow without stopping:

```
1. Login → Dashboard
2. Go to Routes page
3. Click "Créer tournée"
4. Select "Auto" mode
5. Choose 10 families
6. Click "Suivant"
7. Verify review shows 10
8. Click "Créer la tournée"
9. Redirected to routes page
10. Check localStorage for data
11. SUCCESS ✅
```

If all steps work: **IMPLEMENTATION COMPLETE**

---

## Known Limitations (Not Bugs)

- [ ] Does not implement drag & drop reordering (nice-to-have)
- [ ] Does not implement bulk select/deselect (nice-to-have)
- [ ] Does not implement export PDF (future feature)
- [ ] Modal animation might vary by browser

---

## Sign-Off

- [ ] Developer: Implementation verified
- [ ] QA: All tests passed
- [ ] Product: Feature meets requirements
- [ ] Date: ___________

---

## Additional Notes

Any issues found during testing:

```
Issue 1: 
Description: 
Step to reproduce: 
Expected: 
Actual: 
Severity: 

Issue 2:
Description:
...
```
