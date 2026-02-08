# Manual Test Plan - Complete Implementation

## Part 1: Speech Accessibility (5-Minute Quick Test)

### Test 1.1: Speaker Button on Input Fields
**Steps**:
1. Go to Login screen
2. Look for speaker icon (🔊) next to "Username" field
3. Click speaker icon
4. **Expected**: Hear "Username" or French equivalent

**Pass**: Audio plays without errors ✅

### Test 1.2: Speaker Button on Arabic Input
**Steps**:
1. Go to any form with text input
2. Type Arabic text: "مرحبا"
3. Click speaker icon
4. **Expected**: Hears Arabic text in Arabic voice (if available)

**Pass**: Arabic speech detected and played ✅

### Test 1.3: Read Field Label + Error
**Steps**:
1. Go to family creation form
2. Leave "Nom" field empty
3. Submit form (causes error)
4. Click speaker on errored field
5. **Expected**: Hears "Nom de la famille" + error message

**Pass**: Label and error both read ✅

### Test 1.4: Stop Speech
**Steps**:
1. Click speaker button on input
2. While speaking, click speaker button again
3. **Expected**: Speech stops immediately

**Pass**: Speech stops and button icon changes ✅

### Test 1.5: Keyboard Accessible
**Steps**:
1. Go to login form
2. Press Tab until reaching username field
3. Press Tab again to speaker button (focus visible)
4. Press Space or Enter
5. **Expected**: Speech starts

**Pass**: Button focused and activated via keyboard ✅

---

## Part 2: Tournée Creation - Mode Selection (10-Minute Test)

### Test 2.1: Access Tournée Creation
**Steps**:
1. Log in as volunteer or admin
2. Go to "Tournées" in menu
3. Click "Nouvelle tournée" button
4. **Expected**: TourneeCreationScreen loads with 2 mode options

**Pass**: Both modes visible and clickable ✅

### Test 2.2: Automatic Mode - Count Selection
**Steps**:
1. Click "Sélection automatique"
2. Click dropdown with count options
3. Select "10"
4. **Expected**: See "Familles sélectionnées automatiquement:" with exactly 10 families

**Pass**: 10 families displayed ✅

### Test 2.3: Automatic Mode - Deterministic Selection
**Steps**:
1. Complete auto selection of 10 families
2. Note the family names and scores
3. Go back and create another tournée
4. Select "10" again in auto mode
5. **Expected**: Exact same 10 families, same order

**Pass**: Consistent families selected ✅

### Test 2.4: Manual Mode - Search
**Steps**:
1. Go back to mode selection
2. Click "Sélection manuelle"
3. Type "Tunis" in search box
4. **Expected**: List filters to show only Tunis families

**Pass**: Search filters correctly ✅

### Test 2.5: Manual Mode - Selection
**Steps**:
1. In manual mode, find family
2. Click checkbox to select
3. Checkbox shows checkmark
4. Counter increments: "Sélectionnées: 1/25"
5. Click same family again to deselect
6. **Expected**: Family deselected, counter decrements

**Pass**: Checkbox selection works ✅

---

## Part 3: Tournée Review & Creation (10-Minute Test)

### Test 3.1: Review Auto Selection
**Steps**:
1. Create tournée with auto mode, 5 families
2. Proceed to Step 3 (Review)
3. **Expected**: See all 5 families with numbers 1-5, family names, locations

**Pass**: Review displays selection correctly ✅

### Test 3.2: Review Manual Selection
**Steps**:
1. Go back to mode selection
2. Manual mode, select 8 families
3. Proceed to Step 3
4. **Expected**: See exactly 8 families with numbers 1-8

**Pass**: Manual selection matches review ✅

### Test 3.3: Create Tournée Button
**Steps**:
1. Complete review with 5+ families
2. Click "Créer la tournée"
3. Wait for navigation
4. **Expected**: Redirected to RoutePlanningScreen, tournée is "active"

**Pass**: Tournée created and active ✅

### Test 3.4: Tournée Saved to localStorage
**Steps**:
1. Create tournée with 10 families
2. Open browser DevTools → Application → LocalStorage
3. Search for key "active-tournee"
4. **Expected**: JSON object with id, families array (10 items), createdAt, completedVisits: []

**Pass**: Data correctly stored ✅

---

## Part 4: Carte (Map) Page (5-Minute Test)

### Test 4.1: Carte in Menu
**Steps**:
1. Log in as volunteer
2. Look for "Carte" in menu (mobile: bottom nav, desktop: sidebar)
3. Click "Carte"
4. **Expected**: Map page loads showing families on map

**Pass**: Map accessible from menu ✅

### Test 4.2: Carte Shows All Families
**Steps**:
1. On Carte page
2. Look for map markers/pins
3. Count visible families (or use map controls)
4. **Expected**: Multiple families visible on map (at least 25 if not zoomed out)

**Pass**: Families displayed on map ✅

### Test 4.3: Click Family on Map
**Steps**:
1. On Carte page
2. Click on a family marker/pin
3. **Expected**: Either opens family details panel or navigates to family profile

**Pass**: Clicking family works ✅

---

## Part 5: Complete User Journey (20-Minute Integration Test)

### Journey 1: Create & Execute Tournée (Automatic)
**Steps**:
1. Log in as volunteer
2. Go to Tournées
3. Click "Nouvelle tournée"
4. Select "Sélection automatique"
5. Choose 10 families
6. Proceed to review
7. Check all families are present
8. Click "Créer la tournée"
9. On RoutePlanningScreen: verify "Tournée en cours" banner shows
10. Verify 10 families in "Arrêts planifiés" list
11. **Expected**: All steps work seamlessly, tournée created and active

**Pass**: Complete auto workflow ✅

### Journey 2: Create & Execute Tournée (Manual)
**Steps**:
1. Log in as admin
2. Go to Tournées
3. Click "Nouvelle tournée"
4. Select "Sélection manuelle"
5. Search for specific city
6. Select 5-8 families
7. Verify counter shows correct count
8. Proceed to review
9. Verify selected families match review
10. Click "Créer la tournée"
11. **Expected**: Manual selection works, tournée created

**Pass**: Complete manual workflow ✅

### Journey 3: Switch Modes & Verify Clearing
**Steps**:
1. Start tournée creation, select auto mode
2. Choose 10 families
3. Go back to mode selection
4. Switch to manual mode
5. **Expected**: Manual selection is empty (previous auto selection cleared)

**Pass**: Mode switching clears selection ✅

### Journey 4: Access Carte & Navigate
**Steps**:
1. Log in as volunteer
2. Go to Carte from menu
3. See families on map
4. Click on family marker
5. View family profile or details
6. Go back to Carte
7. **Expected**: Seamless map navigation

**Pass**: Carte integration works ✅

---

## Part 6: Edge Cases & Validation (10-Minute Test)

### Test 6.1: Cannot Create Tournée with 0 Families
**Steps**:
1. Start tournée creation, manual mode
2. Do not select any family
3. Try to click "Suivant"
4. **Expected**: Button disabled or error shown

**Pass**: Validation prevents empty tournée ✅

### Test 6.2: Cannot Exceed Max Families
**Steps**:
1. Auto mode: try to select 26+ (should not be option)
2. Manual mode: try to select more than 25 (should be prevented)
3. **Expected**: Cannot exceed 25 families

**Pass**: Max validation works ✅

### Test 6.3: No Duplicate Families
**Steps**:
1. Create manual tournée
2. Select multiple families
3. Check review - each family appears exactly once
4. **Expected**: No duplicates visible

**Pass**: Duplicates prevented ✅

### Test 6.4: Speech on Arabic Arabic Family Names
**Steps**:
1. Find family with Arabic name in form
2. Click speaker icon
3. **Expected**: Arabic name read in Arabic voice

**Pass**: Multilingual speech works ✅

---

## Part 7: Accessibility Testing (15-Minute Test)

### Test 7.1: Keyboard Navigation - Full Form
**Steps**:
1. Go to any form
2. Press Tab 10 times
3. Verify focus visible on all interactive elements
4. Press Shift+Tab to go backward
5. **Expected**: All form controls keyboard reachable

**Pass**: Keyboard navigation complete ✅

### Test 7.2: Focus Ring Visibility
**Steps**:
1. Navigate using Tab through form
2. Check each element has visible focus ring
3. **Expected**: Blue/colored ring visible on focused elements

**Pass**: Focus indicators visible ✅

### Test 7.3: Screen Reader - Forms
**Steps** (if NVDA/JAWS available):
1. Open form
2. Activate screen reader
3. Navigate with arrow keys
4. **Expected**: Labels, fields, errors all announced

**Pass**: Screen reader support ✅

### Test 7.4: High Contrast Labels
**Steps**:
1. View any form field
2. Check label text is readable against background
3. Check error text is readable (usually red on white)
4. **Expected**: All text meets WCAG contrast ratio

**Pass**: Contrast acceptable ✅

---

## Part 8: Mobile Responsiveness (10-Minute Test)

### Test 8.1: Tournament Creation on Mobile
**Steps**:
1. Open app on mobile (or DevTools emulation)
2. Go to Tournée creation
3. Navigate through all 3 steps
4. **Expected**: Responsive layout, no horizontal scroll

**Pass**: Mobile layout responsive ✅

### Test 8.2: Speaker Button on Mobile
**Steps**:
1. Open any form on mobile
2. Speaker icon visible next to input
3. Click speaker button
4. **Expected**: Speech works on mobile browser

**Pass**: Mobile speech functional ✅

### Test 8.3: Carte on Mobile
**Steps**:
1. Open Carte on mobile
2. Map displays full width
3. Can click families on map
4. **Expected**: Map usable on mobile

**Pass**: Mobile map functional ✅

---

## Part 9: Data Consistency (10-Minute Test)

### Test 9.1: Same Families Used Across App
**Steps**:
1. Note families selected in tournée (e.g., FAM001, FAM002)
2. Go to Families list screen
3. Find FAM001 in main list
4. Verify name and details match
5. **Expected**: Same family data everywhere

**Pass**: Data consistency verified ✅

### Test 9.2: Carte Families Match Families List
**Steps**:
1. Count families on Carte
2. Go to Families list and count
3. **Expected**: Same count (all 25 shown somewhere)

**Pass**: Family count consistent ✅

---

## Summary Checklist

### Speech Accessibility
- [ ] Speaker icon visible on inputs
- [ ] Reads label + value + error
- [ ] Works with Arabic
- [ ] Can be stopped/paused
- [ ] Keyboard accessible
- [ ] Works on mobile

### Tournée Creation - Automatic Mode
- [ ] Mode selectable
- [ ] Count dropdown works (5, 10, 15, 20, 25)
- [ ] Families auto-selected by score
- [ ] Selection is deterministic
- [ ] Can proceed to review
- [ ] Can create tournée

### Tournée Creation - Manual Mode
- [ ] Mode selectable
- [ ] List searchable
- [ ] Can select/deselect families
- [ ] Counter updates
- [ ] Can proceed with 1+ families
- [ ] Cannot proceed with 0

### Tournée Review
- [ ] Shows all selected families
- [ ] Numbers families 1, 2, 3...
- [ ] Shows family details
- [ ] "Créer la tournée" saves correctly
- [ ] Redirects to routes screen

### Carte Page
- [ ] Accessible from menu (admin + volunteer)
- [ ] Shows families on map
- [ ] Can click to view details
- [ ] Responsive on mobile

### General
- [ ] No broken links/routing
- [ ] No console errors
- [ ] Data persists in localStorage
- [ ] Mobile responsive
- [ ] Keyboard accessible
- [ ] Screen reader compatible
- [ ] All UI in French

---

## Test Status

**Date**: [Enter date]
**Tester**: [Enter name]
**Environment**: [Browser/Device]
**Result**: ☐ PASS ☐ FAIL

**Issues Found**:
1. [List any issues]
2. [...]

**Sign Off**: ___________________
