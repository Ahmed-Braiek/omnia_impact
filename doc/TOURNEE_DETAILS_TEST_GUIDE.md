# Tournée Details Screen - Quick Test Guide

## How to Test

### Step 1: Create a Tournée
1. Open the app and click "Tournées" in menu
2. Click "Créer une tournée" button
3. Select **Auto mode** (5 families)
4. Click "Créer la tournée"

### Step 2: Verify New Design

#### Header Section
- [ ] Title shows "Détails de la tournée"
- [ ] Date shows current date in French format (e.g., "Vendredi 7 février 2026")
- [ ] Status badge shows "🔵 En cours" (blue circle)

#### Summary Stats
- [ ] Shows 3 cards:
  - [ ] "Nombre de familles" = 5
  - [ ] "Visites complétées" = 0/5
  - [ ] "Progression" = 0%

#### Main Layout
- **Desktop (wide screen):**
  - [ ] Left column: Families list (2/3 width)
  - [ ] Right column: Map + selected family (1/3 width)

- **Mobile (narrow screen):**
  - [ ] Single column stacked layout
  - [ ] Families list first
  - [ ] Map below
  - [ ] Buttons in fixed bottom bar

### Step 3: Test Family Selection

#### Family List
- [ ] Shows 5 family cards
- [ ] Each card shows:
  - [ ] Number (1, 2, 3, 4, 5)
  - [ ] Family name (e.g., "Ben Ali")
  - [ ] Priority badge (Critique/Élevée/Normal)
  - [ ] Location (ville, gouvernorat)
  - [ ] Member count
  - [ ] Status ("À visiter" for all initially)

#### Select a Family
- [ ] Click on any family card
- [ ] Card should highlight with blue border and background
- [ ] Right panel should show:
  - [ ] "Famille sélectionnée"
  - [ ] Family name
  - [ ] Location
  - [ ] "Voir le profil →" link

### Step 4: Test Main CTA Buttons

#### Button Visibility
- [ ] Only 2 buttons visible (critical requirement)
  1. "Naviguer" (blue, primary)
  2. "Enregistrer visite" (outline, secondary)

- [ ] No other action buttons visible
- [ ] No "Export" button
- [ ] No individual family navigation buttons
- [ ] No confusing duplicate actions

#### "Naviguer" Button
- [ ] Button is **always enabled** (blue color)
- [ ] Hover effect shows darker blue
- [ ] Click → Opens Google Maps navigation
- [ ] Should show driving route to first unvisited family

#### "Enregistrer visite" Button
- [ ] Button is **disabled** (grayed out) when no family selected
- [ ] Select a family → Button becomes **enabled**
- [ ] Hover effect shows border highlight
- [ ] Click → Opens visit registration drawer

### Step 5: Test Visit Registration Flow

1. Select a family card
2. Click "Enregistrer visite"
3. Drawer opens with family details
4. Fill form:
   - [ ] Date: today (auto-filled)
   - [ ] Add packs (optional)
   - [ ] Add description (optional)
5. Click "Enregistrer"
6. **Verify:**
   - [ ] Drawer closes
   - [ ] Success toast appears
   - [ ] Family card shows checkmark (✓ Visité)
   - [ ] Family number badge changes to green
   - [ ] **Next unvisited family is auto-selected** (important!)
   - [ ] "Visites complétées" updated (1/5)
   - [ ] "Progression" updated (20%)

### Step 6: Complete All Visits

1. Repeat Step 5 for remaining families
2. After each registration:
   - [ ] Verify family marked as visited
   - [ ] Verify next family auto-selected
   - [ ] Verify stats update

3. After last visit:
   - [ ] All families show checkmarks
   - [ ] "Visites complétées" shows 5/5
   - [ ] "Progression" shows 100%
   - [ ] Click "Naviguer" → Shows "Toutes les visites sont terminées."

### Step 7: Test Mobile Responsiveness

1. Open app on mobile device (or use browser dev tools)
2. Set viewport width < 1024px (lg breakpoint)
3. **Verify:**
   - [ ] Layout stacks vertically
   - [ ] Families list takes full width
   - [ ] Map preview is readable
   - [ ] Buttons are in fixed bottom bar
   - [ ] Content doesn't overlap buttons
   - [ ] Text sizes are readable
   - [ ] Spacing is appropriate

### Step 8: Test Manual Mode

1. Go back to "Tournées" menu
2. Create new tournée with **Manual mode**
3. Select 3 families manually
4. Complete flow:
   - [ ] Header and stats work
   - [ ] Family selection works
   - [ ] Registration and auto-selection work
   - [ ] All families marked visited

## Quick Checklist

### Layout (3.6A)
- [ ] Header with title and date
- [ ] Status badge ("En cours" or "Brouillon")
- [ ] 3 summary stat cards
- [ ] 2-column desktop layout
- [ ] Mobile-friendly responsive design
- [ ] Map preview on right (desktop)
- [ ] Selected family context panel

### CTA Buttons (3.6B) - CRITICAL
- [ ] Only 2 buttons visible
- [ ] "Naviguer" button (primary)
- [ ] "Enregistrer visite" button (secondary)
- [ ] "Enregistrer visite" disabled when no selection
- [ ] No other action buttons visible

### Visit Logic (3.6C)
- [ ] Visit drawer opens for selected family
- [ ] Family marked as visited after registration
- [ ] Next family auto-selected
- [ ] Stats update (completed count, progress %)

### No Clutter (3.6D)
- [ ] No export button
- [ ] No individual navigate buttons on cards
- [ ] No duplicate actions
- [ ] Only essential UI elements

### Navigation (3.6E)
- [ ] All redirects work correctly
- [ ] Back button preserves selection
- [ ] Family profile link works

### Design Polish (3.6F)
- [ ] Colors match design system
- [ ] Typography is clean and readable
- [ ] Spacing is consistent
- [ ] Icons are clear
- [ ] Transitions are smooth
- [ ] Empty states are handled gracefully

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Enregistrer visite" always disabled | Select a family by clicking the card |
| No family auto-selects after visit | Check `selectedFamilyId` state update |
| Buttons don't show | Check Step 2 layout exists in code |
| Mobile buttons overlap content | Add pb-24 to main element |
| Selection doesn't persist | State resets on navigation - expected |

## Success Criteria

✅ **Test passes if:**
1. Only 2 main buttons visible (Naviguer + Enregistrer visite)
2. Family selection works and shows visual feedback
3. "Enregistrer visite" is disabled/enabled based on selection
4. Visit registration opens drawer for correct family
5. After registration, next family auto-selects
6. Stats update correctly
7. Layout is responsive on mobile
8. All colors match design system
9. No unnecessary clutter or duplicate buttons
10. Professional, clean appearance

## Estimated Test Time

- Full flow (auto mode): **5-10 minutes**
- Manual mode verification: **5 minutes**
- Mobile responsiveness: **5 minutes**
- **Total: ~15-20 minutes**

## Need Help?

- Technical details: See `TOURNEE_DETAILS_REDESIGN.md`
- Visual mockups: See `TOURNEE_DETAILS_VISUAL.md`
- Implementation: Check `/components/route-planning-screen.tsx` Step 2 section
