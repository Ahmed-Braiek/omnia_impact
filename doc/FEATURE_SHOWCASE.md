# Feature Showcase - See It In Action

## 🎯 Quick Navigation

### Feature 1: AI Prediction Modal on Family Creation
**Where**: Family Form Screen (Step 7 - Final Submission)

```
Dashboard → Families → + Créer une famille
→ Fill all 7 steps
→ Click "Enregistrer" on final step
→ 🎨 AI Prediction Modal appears with animation
```

**What to look for**:
- Beautiful gradient header (blue to darker blue)
- Spinning loader for 2 seconds
- Risk assessment appears with smooth slide-up animation
- Color-coded circle showing score (0-100):
  - 🟢 Green = Normal priority (0-59)
  - 🟠 Orange = High priority (60-79)
  - 🔴 Red = Critical priority (80-100)
- List of vulnerability factors (elderly members, children, disabilities, etc.)
- Recommendation text based on risk level

**Key Animation Classes** (in `ai-prediction-modal.tsx:144`):
```tsx
className="... animate-in fade-in zoom-in-95 duration-300"
```

---

### Feature 2: Visit Registration Drawer
**Where**: Route Planning Screen - Tournée Stops List

```
Dashboard → Planification de tournée
→ Select families → Click "Démarrer la tournée"
→ View family list
→ Click checkmark (✓) icon next to any family
→ 🎪 Visit Registration Drawer slides in from right
```

**What to look for**:
- Dark overlay appears behind drawer
- Drawer slides in from right side with shadow
- Shows family name, address, members, priority
- Date picker (defaults to today)
- "Packs distribués" section
- Can add multiple packs with quantity controls
- Add notes and description
- "Enregistrer" button to save visit

**Key Component Location** (in `route-planning-screen.tsx:676-695`):
```tsx
{selectedFamilyForVisit && (
  <VisitRegistrationDrawer
    isOpen={showVisitRegistration}
    onClose={() => {
      setShowVisitRegistration(false);
      setSelectedFamilyForVisit(null);
    }}
    onVisitSubmitted={(visitData) => {
      markVisitCompleted(selectedFamilyForVisit.id);
      setShowVisitRegistration(false);
      setSelectedFamilyForVisit(null);
    }}
    family={selectedFamilyForVisit}
  />
)}
```

---

## 📊 Data Flow Diagram

### Family Creation → AI Prediction
```
FamilyFormScreen (step 7)
    ↓
User clicks "Enregistrer"
    ↓
handleSubmit() → setShowAIPrediction(true)
    ↓
AIPredictionModal
    ├── 2-sec loading animation
    ├── Calculate score:
    │   ├── Base: 50 points
    │   ├── +15 per elderly member
    │   ├── +12 per child under 6
    │   ├── +20 if chronic diseases
    │   ├── +15 if disabilities
    │   └── +10 if family > 6 members
    ├── Determine risk level (normal/high/critical)
    └── Show results animation
    ↓
User clicks "Continuer"
    ↓
handleAIPredictionClose() → setCurrentPage('families')
```

### Tournée Visit Registration
```
RoutePlanningScreen (step 2)
    ↓
Family list displays
    ├── Each family has checkmark (✓) icon
    ├── Click checkmark
    │   └── setSelectedFamilyForVisit(family)
    │   └── setShowVisitRegistration(true)
    ↓
VisitRegistrationDrawer opens
    ├── Load packs from packsService
    ├── User selects packs + quantities
    ├── User fills date, notes, description
    └── Click "Enregistrer"
    ↓
onVisitSubmitted callback fires
    ├── Create VisitData object
    ├── Save to localStorage (visit-{familyId})
    ├── markVisitCompleted(family.id)
    └── Close drawer & reset state
    ↓
Family card updates:
    ├── Checkmark changes to green (✓)
    ├── Background color changes to green-50
    ├── Status badge shows "✓ Visité"
```

---

## 🔧 Configuration & Customization

### AI Scoring Algorithm
**File**: `components/ai-prediction-modal.tsx:91-138`

Adjust these multipliers to change risk scoring:
```typescript
if (data.elderlyMembers > 0) {
  score += data.elderlyMembers * 15;  // ← Change multiplier
}
if (data.childrenUnder6 > 0) {
  score += data.childrenUnder6 * 12;  // ← Change multiplier
}
if (data.chronicDiseases) {
  score += 20;  // ← Change points
}
if (data.disabilities) {
  score += 15;  // ← Change points
}
```

### Risk Level Thresholds
**File**: `components/ai-prediction-modal.tsx:125-131`

```typescript
if (score >= 80) {
  riskLevel = 'critical';  // ← Change threshold
} else if (score >= 60) {
  riskLevel = 'high';      // ← Change threshold
}
```

### Animation Duration
**File**: `components/ai-prediction-modal.tsx:86`

```typescript
const timer = setTimeout(() => {
  const result = calculateAIPrediction(familyData);
  setPrediction(result);
  setIsAnalyzing(false);
}, 2000);  // ← Change milliseconds (2000 = 2 seconds)
```

---

## 🎨 Style Customization

### AI Modal Colors
- **Critical** (Red): `#EF4444`
- **High** (Orange): `#F97316`
- **Normal** (Green): `#22C55E`

Change in `getRiskColor()` function (line 27-36)

### Drawer Width (Mobile/Desktop)
**File**: `visit-registration-drawer.tsx:151`
```tsx
<div className="fixed right-0 top-0 bottom-0 w-full sm:w-96 ...">
                                           ^^^^^^      ^^^^^^
                                  Mobile: full  Desktop: 384px
```

---

## 🚀 Troubleshooting

### AI Modal Not Showing
✓ Check: Is `showAIPrediction` state being set to true?
✓ Check: Is AIPredictionModal imported?
✓ Check: Is modal receiving familyData prop?

### Visit Drawer Not Opening
✓ Check: Is `showVisitRegistration` state being set to true?
✓ Check: Is `selectedFamilyForVisit` set with valid family object?
✓ Check: Is VisitRegistrationDrawer rendered at bottom of component?

### Packs Not Loading in Drawer
✓ Check: Is packsService working?
✓ Check: Is useEffect hook loading packs when drawer opens?
✓ Check: Are packs in localStorage or database?

---

## 📱 Responsive Behavior

| Screen | AI Modal | Visit Drawer |
|--------|----------|--------------|
| Mobile | Full width centered | Full width from right |
| Tablet | Centered max-w-sm | 80% width from right |
| Desktop | Centered max-w-sm | 384px (w-96) from right |

---

## ✅ Testing Scenarios

### Scenario 1: Family with Critical Risk
1. Create family with:
   - 2 elderly members
   - 2 children under 6
   - Chronic diseases: Yes
   - Disabilities: Yes
   - 8 total members
2. Expected score: 50 + (2×15) + (2×12) + 20 + 15 + 10 = 144 → 100 (capped)
3. Expected level: 🔴 Critique

### Scenario 2: Family with Normal Risk
1. Create family with:
   - 0 elderly members
   - 0 children under 6
   - Chronic diseases: No
   - Disabilities: No
   - 4 total members
2. Expected score: 50
3. Expected level: 🟢 Normal

### Scenario 3: Complete Visit Workflow
1. Create family with high risk
2. Close AI modal (should see prediction)
3. Go to route planning
4. Create tournée with that family
5. Click checkmark on family
6. Visit drawer opens
7. Add 2-3 packs
8. Click "Enregistrer"
9. Family card should show green checkmark

---

## 📞 Support

For issues or questions:
1. Check `INTEGRATION_COMPLETE.md` for technical details
2. Review component files for comments
3. Check browser console for error messages
4. Review localStorage for saved data

---
Last Updated: 2024
Status: ✅ All features working and integrated
