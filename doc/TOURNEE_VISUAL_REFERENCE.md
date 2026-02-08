# Tournée Feature - Visual Reference

## Screen 1: Route Planning - Empty State

```
┌─────────────────────────────────────────────────────┐
│                    TOURNÉES ET ROUTES                │
│     Organisez et gérez vos visites sur le terrain    │
│                                                      │
│  ┌───────────────────────────────────────────────┐  │
│  │                                               │  │
│  │         🗺️  Aucune tournée active             │  │
│  │                                               │  │
│  │  Créez une nouvelle tournée pour commencer   │  │
│  │  à planifier vos visites aux familles.       │  │
│  │                                               │  │
│  │         [⚡ Créer une tournée]               │  │
│  │                                               │  │
│  └───────────────────────────────────────────────┘  │
│                                                      │
│  ┌─────────────────────────────────────────────┐    │
│  │ ⚡ Sélection automatique                    │    │
│  │ Le système sélectionne les familles...      │    │
│  └─────────────────────────────────────────────┘    │
│                                                      │
│  ┌─────────────────────────────────────────────┐    │
│  │ 👥 Sélection manuelle                       │    │
│  │ Ou choisissez les familles que vous...      │    │
│  └─────────────────────────────────────────────┘    │
│                                                      │
│  ┌─────────────────────────────────────────────┐    │
│  │ 🧭 Navigation guidée                        │    │
│  │ Navigation étape par étape vers chaque...   │    │
│  └─────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────┘
```

## Screen 2: Tournée Creation - Step 1: Mode Selection

```
┌──────────────────────────────────────────────────────┐
│  ← Retour                                            │
│  ● → → 3                                             │ Progress
│                                                      │
│  Créer une nouvelle tournée                         │
│  Choisissez comment sélectionner les familles       │
│                                                      │
│  ┌─────────────────────────┬───────────────────────┐│
│  │                         │                       ││
│  │ 👥 Sélection automatique│ ✓ Sélection manuelle  ││
│  │ Le système choisit les │ Vous choisissez       ││
│  │ familles par priorité.  │ exactement les        ││
│  │                         │ familles              ││
│  │ Rapide et basé sur les  │ Contrôle complet.     ││
│  │ scores d'IA. Vous       │ Cherchez et           ││
│  │ pouvez retirer des      │ sélectionnez les      ││
│  │ familles avant...        │ familles une par une. ││
│  │                         │                       ││
│  └─────────────────────────┴───────────────────────┘│
└──────────────────────────────────────────────────────┘
```

## Screen 3: Step 2 - Auto Selection

```
┌──────────────────────────────────────────────────────┐
│  ← Retour                                            │
│  ● → → 3                                             │ Progress
│                                                      │
│  Sélectionner le nombre de familles                 │
│  Choisissez combien de familles (max 25)            │
│                                                      │
│  Nombre de familles                                 │
│  ┌─────────────────────────────────────────┐       │
│  │ 5 familles                           ▼ │       │
│  └─────────────────────────────────────────┘       │
│                                                      │
│  ┌─────────────────────────────────────────┐       │
│  │ 📋 Familles sélectionnées automatiquement: │      │
│  │                                          │       │
│  │ ✓ Famille Saïdi          (Score: 92)    │       │
│  │   Carthage • Priorité: Critique          │       │
│  │                                          │       │
│  │ ✓ Famille Ben Ali         (Score: 85)   │       │
│  │   Tunis • Priorité: Élevée               │       │
│  │                                          │       │
│  │ ✓ Famille Trabelsi        (Score: 72)   │       │
│  │   La Marsa • Priorité: Normale           │       │
│  │                                          │       │
│  │ Vous pourrez retirer des familles...    │       │
│  │                                          │       │
│  └─────────────────────────────────────────┘       │
│                                                      │
│              [Modifier] [Continuer]                 │
└──────────────────────────────────────────────────────┘
```

## Screen 4: Step 2 - Manual Selection

```
┌──────────────────────────────────────────────────────┐
│  ← Retour                                            │
│  ● → → 3                                             │ Progress
│                                                      │
│  Sélectionner les familles                          │
│  Cherchez et sélectionnez les familles désirées      │
│                                                      │
│  Recherche                                          │
│  ┌─────────────────────────────────────────┐       │
│  │ 🔍 Chercher par nom, ville, référence... │       │
│  └─────────────────────────────────────────┘       │
│                                                      │
│  Sélectionnées: 2/25                                │
│                                                      │
│  ┌─────────────────────────────────────────┐       │
│  │ ☑ Famille Ben Ali                      │       │
│  │   Tunis • FAM-2024-001                   │       │
│  │                                          │       │
│  │ ☐ Famille Trabelsi                     │       │
│  │   La Marsa • FAM-2024-002                │       │
│  │                                          │       │
│  │ ☑ Famille Saïdi                        │       │
│  │   Carthage • FAM-2024-003                │       │
│  │                                          │       │
│  └─────────────────────────────────────────┘       │
│                                                      │
│  ┌─────────────────────────────────────────┐       │
│  │ Sélection (2 familles):                  │       │
│  │                                          │       │
│  │ • Famille Ben Ali                    [🗑]       │
│  │ • Famille Saïdi                     [🗑]       │
│  │                                          │       │
│  └─────────────────────────────────────────┘       │
│                                                      │
│              [Modifier] [Continuer]                 │
└──────────────────────────────────────────────────────┘
```

## Screen 5: Mode Switch Confirmation Modal

```
                  ╔════════════════════════╗
                  ║  Changer le mode de    ║
                  ║  sélection ?           ║
                  ║                        ║
                  ║   ⚠️                   ║
                  ║                        ║
                  ║  Changer le mode       ║
                  ║  effacera la           ║
                  ║  sélection actuelle.   ║
                  ║                        ║
                  ║ [Annuler] [Confirmer] ║
                  ╚════════════════════════╝
```

## Screen 6: Step 3 - Review

```
┌──────────────────────────────────────────────────────┐
│  ← Retour                                            │
│  ● → → ✓                                             │ Progress
│                                                      │
│  Aperçu de la tournée                               │
│  5 familles sélectionnée                            │
│                                                      │
│  ┌────────┬──────────┬──────────┐                  │
│  │   5    │   84     │   32     │                  │
│  │Familles│ Score Moy│ Membres  │                  │
│  └────────┴──────────┴──────────┘                  │
│                                                      │
│  ┌─────────────────────────────────────────┐       │
│  │ 1. Famille Saïdi               (92)    │       │
│  │    Carthage • Gouvernorat • FAM-2024-3  │       │
│  │                                          │       │
│  │ 2. Famille Ben Ali              (85)   │       │
│  │    Tunis • Gouvernorat • FAM-2024-1     │       │
│  │                                          │       │
│  │ 3. Famille Trabelsi             (72)   │       │
│  │    La Marsa • Gouvernorat • FAM-2024-2  │       │
│  │                                          │       │
│  │ 4. Famille Karim                (68)   │       │
│  │    Sfax • Gouvernorat • FAM-2024-4      │       │
│  │                                          │       │
│  │ 5. Famille Abdou                (65)   │       │
│  │    Gafsa • Gouvernorat • FAM-2024-5     │       │
│  │                                          │       │
│  └─────────────────────────────────────────┘       │
│                                                      │
│        [Modifier]  [Créer la tournée (5)]          │
└──────────────────────────────────────────────────────┘
```

## Screen 7: Route Planning - Active Tournée

```
┌──────────────────────────────────────────────────────┐
│                    TOURNÉES ET ROUTES                │
│     Organisez et gérez vos visites sur le terrain    │
│                                                      │
│  ╔══════════════════════════════════════════════╗  │
│  ║ 🧭 Tournée en cours                         ║  │
│  ║ 0 sur 5 visites complétées                  ║  │
│  ║                          [⟲ Reprendre] [❌] ║  │
│  ║                                              ║  │
│  ║ Progression                                  ║  │
│  ║ ▓░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 0%  ║  │
│  ╚══════════════════════════════════════════════╝  │
│                                                      │
│  Familles de la tournée (5)                        │
│  ┌─────────────────────────────────────────┐      │
│  │ 1. ✓ Famille Saïdi                      │      │
│  │    Carthage • 8 membres                  │      │
│  │                                          │      │
│  │ 2.   Famille Ben Ali                    │      │
│  │    Tunis • 6 membres                     │      │
│  │                                          │      │
│  │ 3.   Famille Trabelsi                   │      │
│  │    La Marsa • 4 membres                  │      │
│  │                                          │      │
│  │ 4.   Famille Karim                      │      │
│  │    Sfax • 5 membres                      │      │
│  │                                          │      │
│  │ 5.   Famille Abdou                      │      │
│  │    Gafsa • 6 membres                     │      │
│  │                                          │      │
│  └─────────────────────────────────────────┘      │
└──────────────────────────────────────────────────────┘
```

## Color Palette

```
Primary Actions:   #3B82F6 (Blue)
Success:          #10B981 (Green)  
Auto Mode:        #60A5FA (Light Blue)
Manual Mode:      #10B981 (Emerald)
Warning/Alert:    #F59E0B (Amber)
Error:            #EF4444 (Red)
Backgrounds:      #F9FAFB (Gray 50) / #FFFFFF (White)
Borders:          #E5E7EB (Gray 200)
Text:             #111827 (Gray 900) / #6B7280 (Gray 500)
```

## Typography Scale

```
Hero Title:       text-3xl font-bold (32px, bold)
Page Title:       text-2xl font-semibold (24px, semibold)
Section Title:    text-lg font-semibold (18px, semibold)
Body Text:        text-base font-normal (16px, normal)
Small Text:       text-sm font-normal (14px, normal)
Tiny Text:        text-xs font-normal (12px, normal)
```

## Component States

```
Button States:
├─ Default:    bg-primary text-white
├─ Hover:      bg-primary/90 (darker)
├─ Disabled:   opacity-50 cursor-not-allowed
└─ Loading:    spinner animation

Card States:
├─ Default:    border border-gray-200
├─ Hover:      border-primary bg-primary/5
├─ Active:     border-primary bg-primary/10
└─ Error:      border-red-500 bg-red-50

Input States:
├─ Default:    bg-gray-50 border border-gray-200
├─ Focused:    border-primary ring ring-primary/10
├─ Disabled:   opacity-50 cursor-not-allowed
└─ Error:      border-red-500 bg-red-50

Checkbox States:
├─ Unchecked:  bg-gray-300
├─ Checked:    bg-green-600 ✓
└─ Disabled:   opacity-50

Modal States:
├─ Closed:     display: none
└─ Open:       fixed inset-0 z-50 bg-black/50
```

## Layout Grid

```
Mobile (320px):
├─ Full width minus padding (4px each side)
├─ Single column layout
└─ Bottom nav fixed

Tablet (768px):
├─ 90% width, centered
├─ 2-column grid for selections
└─ Sidebar appears

Desktop (1024px):
├─ max-w-4xl (56rem) centered
├─ Full desktop layout
├─ Sidebar navigation
└─ Horizontal cards
```

## Spacing System

```
xs: 0.5rem (8px)
sm: 1rem (16px)
md: 1.5rem (24px)
lg: 2rem (32px)
xl: 3rem (48px)
2xl: 4rem (64px)

Applied:
├─ Page padding: px-4 (mobile) → px-6 (desktop)
├─ Section gaps: gap-4 (mobile) → gap-6 (desktop)
├─ Card padding: p-4 (mobile) → p-6 (desktop)
└─ Button: px-4 py-3 (standard)
```

## Animation & Transitions

```
Button Hover:    transition-colors 200ms
Border Change:   transition-all 200ms
Modal Appear:    backdrop-blur + fade-in
Dropdown:        max-height smooth open/close
Checkbox:        scale + color transition
Progress:        smooth width animation
```
