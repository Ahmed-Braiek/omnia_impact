# Implementation Roadmap - Critical Updates Required

## Completed Tasks ✅

1. **Login Page Centering** - DONE
   - Already properly centered using flexbox: `flex items-center justify-center`
   - No gap on left, responsive on mobile/desktop

2. **Articles Service** - DONE (`/services/articles-service.ts`)
   - Full CRUD mock API with 30 articles
   - Methods: getAll, getById, search, create, update, delete, getByCategory
   - Ready for API replacement

3. **Packs Service** - DONE (`/services/packs-service.ts`)
   - Full CRUD mock API with 5 packs
   - Methods: getAll, getById, search, create, update, delete, getByCategory, clone
   - Ready for API replacement

4. **Articles Management UI** - DONE (`/components/articles-screen.tsx`)
   - Complete CRUD: Create, Read, Update, Delete
   - Search and category filtering
   - Responsive: Table view (desktop) + Card view (mobile)
   - Delete confirmation dialogs
   - French labels and messages
   - Skeleton loaders for loading states
   - Admin-only access control

5. **Packs Management UI** - DONE (`/components/packs-management-screen.tsx`)
   - Complete CRUD: Create, Read, Update, Delete
   - Pack builder with article selection and quantity adjustment
   - Search and category filtering
   - Responsive grid layout
   - Delete confirmation dialogs
   - French labels and messages
   - Admin-only access control

## Remaining Critical Tasks ⏳

### Task 1: Update app/page.tsx Router
**File:** `/vercel/share/v0-project/app/page.tsx`

**Changes Required:**
```typescript
// Add import
import { PacksManagementScreen } from '@/components/packs-management-screen';

// Update existing ArticlesScreen import to use new one
// Replace: import { ArticlesScreen } from '@/components/articles-screen';
// With the new complete version already in place

// In AppContent() function, add route handler (after articles route):
if (currentPage === 'packs-management') {
  return <PacksManagementScreen />;
}
```

**Line to find and update:** Around line 18-19, add the packs management route

---

### Task 2: Add Packs Selection Step to Family Form
**File:** `/vercel/share/v0-project/components/family-form-screen.tsx`

**Changes Required:**

1. **Import the packs service:**
   ```typescript
   import { packsService, type Pack } from '@/services/packs-service';
   ```

2. **Add to FormData interface (line ~12):**
   ```typescript
   selectedPacks: string[]; // Array of pack IDs
   ```

3. **Initialize in state (line ~41):**
   ```typescript
   selectedPacks: [],
   ```

4. **Update totalSteps from 6 to 7:**
   ```typescript
   const totalSteps = 7;
   ```

5. **Add packs loading in useEffect (add to component):**
   ```typescript
   const [availablePacks, setAvailablePacks] = useState<Pack[]>([]);
   
   useEffect(() => {
     const loadPacks = async () => {
       const packs = await packsService.getAll();
       setAvailablePacks(packs);
     };
     loadPacks();
   }, []);
   ```

6. **Update step validation (line ~141):**
   ```typescript
   if (step === 6) {
     return true; // Packs selection is optional
   }
   ```

7. **Add new Step 7 UI (after Step 6, before close div):**
   ```tsx
   {/* Step 7: Packs Selection */}
   {step === 7 && (
     <div className="space-y-5">
       <div>
         <label className="block text-sm font-medium text-foreground mb-4">
           Packs nécessaires pour cette famille
         </label>
         <p className="text-sm text-muted-foreground mb-4">
           Sélectionnez un ou plusieurs packs pour fournir une aide adaptée.
         </p>
       </div>

       <div className="space-y-3">
         {availablePacks.map((pack) => (
           <label
             key={pack.id}
             className="flex items-start gap-3 p-4 border-2 border-border rounded-xl cursor-pointer hover:bg-muted transition-colors"
           >
             <input
               type="checkbox"
               checked={formData.selectedPacks.includes(pack.id)}
               onChange={() => {
                 handleInputChange(
                   'selectedPacks',
                   formData.selectedPacks.includes(pack.id)
                     ? formData.selectedPacks.filter((id) => id !== pack.id)
                     : [...formData.selectedPacks, pack.id]
                 );
               }}
               className="w-5 h-5 mt-0.5"
             />
             <div className="flex-1">
               <h4 className="font-semibold text-foreground">{pack.name}</h4>
               <p className="text-sm text-muted-foreground">{pack.description}</p>
               <p className="text-xs text-primary mt-1">
                 {pack.items.length} articles
               </p>
             </div>
           </label>
         ))}
       </div>

       {formData.selectedPacks.length > 0 && (
         <div className="bg-primary/10 border border-primary rounded-xl p-4">
           <p className="text-sm font-medium text-primary">
             {formData.selectedPacks.length} pack(s) sélectionné(s)
           </p>
         </div>
       )}
     </div>
   )}
   ```

8. **Update step display (line ~188):**
   ```typescript
   [
     t('family.step1'),
     'Localisation',
     t('family.step2'),
     t('family.step3'),
     t('family.step4'),
     t('family.step5'),
     'Packs nécessaires',
   ][step - 1]
   ```

---

### Task 3: Complete Tournée Logic Review & Fix
**File:** `/vercel/share/v0-project/components/route-planning-screen.tsx`

**Critical Changes Required:**

1. **Fix button redirections:**
   - "Démarrer" button should properly initialize tournée and navigate
   - "Voir détail" buttons need correct family ID passing
   - All "Retour" buttons should route back to families or dashboard

2. **Fix route handling logic:**
   - Ensure family IDs are properly passed through navigation
   - Validate tournée state persistence in localStorage

3. **Add proper toasts for success/error:**
   ```typescript
   import { toast } from 'sonner';
   
   // After successful tournée start:
   toast.success(`Tournée ${newTournee.id} démarrée`);
   
   // On error:
   toast.error('Erreur: veuillez réessayer');
   ```

---

### Task 4: Refactor "Enregistrer visite" UI & Logic
**File:** `/vercel/share/v0-project/components/visit-log-screen.tsx`

**Critical Changes Required:**

1. **Add OK icon to family list:**
   - Show checkmark/OK icon in the stop list
   - Only on clicking OK, show "Enregistrer visite" form

2. **Replace "Type d'aide" with "Packs distribués":**
   ```typescript
   // OLD:
   const AID_TYPES = [
     { id: 'food', label: 'visit.food', icon: '🍎' },
     // ...
   ];

   // NEW: Load packs instead
   const [availablePacks, setAvailablePacks] = useState<Pack[]>([]);
   const [selectedPacks, setSelectedPacks] = useState<Map<string, number>>(new Map());
   // selectedPacks: Map of packId -> quantity
   ```

3. **Update form structure:**
   ```typescript
   interface VisitFormData {
     date: string;
     packsDistributed: { packId: string; quantity: number }[]; // NEW
     description: string; // NEW - detailed notes
     photoUploaded: boolean;
     // REMOVED: aidTypes, quantity
   }
   ```

4. **Show OK icon per family (add to family list rendering):**
   ```tsx
   <button
     onClick={() => {
       setSelectedFamilyForVisit(family.id);
       setShowVisitForm(true);
     }}
     className="p-2 hover:bg-green-100 text-green-600 rounded-lg"
   >
     <CheckCircle className="w-5 h-5" />
   </button>
   ```

5. **Make visit form conditional:**
   ```typescript
   const [showVisitForm, setShowVisitForm] = useState(false);
   const [selectedFamilyForVisit, setSelectedFamilyForVisit] = useState<string | null>(null);
   
   if (!showVisitForm || !selectedFamilyForVisit) {
     return (
       <>
         {/* Family list with OK icons */}
         {/* Show "Enregistrer visite" button only when family selected */}
       </>
     );
   }
   
   return (
     <>
       {/* Modal or drawer with visit form */}
       {/* Pre-filled with selected family info */}
     </>
   );
   ```

---

## Migration Notes

### Services
All services are mock-based but structured to easily swap with real API:
```typescript
// Current: Mock
const result = await articlesService.create(article);

// Future: Just replace service implementation
// const result = await fetch('/api/articles', { method: 'POST', body: JSON.stringify(article) })
```

### Data Flow
- Family Form → saves selectedPacks as string array
- When creating visit → send packed info with visit data
- Backend can map selectedPacks array to actual pack contents

---

## Testing Checklist

- [ ] Login page centered on desktop and mobile
- [ ] Articles CRUD: Create → Read → Update → Delete works
- [ ] Articles search and filter functional
- [ ] Packs CRUD: Create → Read → Update → Delete works
- [ ] Packs builder: Article selection with quantities
- [ ] Family form Step 7: Packs selection displays and saves
- [ ] Tournée buttons all working with correct redirects
- [ ] Visit form only shows after OK icon click
- [ ] Visit form displays packs instead of aid types
- [ ] All French labels display correctly
- [ ] Admin-only pages blocked for volunteers
- [ ] Mobile responsiveness: All screens work on small screens

---

## Files Summary

### New Files Created
- `/services/articles-service.ts` - Articles CRUD service
- `/services/packs-service.ts` - Packs CRUD service
- `/components/packs-management-screen.tsx` - Packs management UI

### Modified Files
- `/components/articles-screen.tsx` - Completely rewritten with full CRUD
- `/components/family-form-screen.tsx` - Will add step 7 for packs
- `/components/visit-log-screen.tsx` - Will refactor for packs + OK icon
- `/components/route-planning-screen.tsx` - Will fix routing and toasts
- `/app/page.tsx` - Will add packs-management route

### To Update in app/page.tsx
Add import:
```typescript
import { PacksManagementScreen } from '@/components/packs-management-screen';
```

Add route (after articles):
```typescript
if (currentPage === 'packs-management') {
  return <PacksManagementScreen />;
}
```

---

## Priority Order for Remaining Work

1. **HIGH**: Update app/page.tsx router (5 min)
2. **HIGH**: Add Step 7 to family form (10 min)
3. **HIGH**: Refactor visit-log-screen for packs (15 min)
4. **MEDIUM**: Fix tournée routing and buttons (10 min)
5. **MEDIUM**: Add toasts to tournée flows (5 min)
6. **LOW**: Polish UI/animations (optional)

**Total estimated time: 45 minutes**
