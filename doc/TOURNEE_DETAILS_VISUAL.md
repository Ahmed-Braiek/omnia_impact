# Tournée Details Screen - Visual Layout

## Desktop Layout (lg breakpoint)

```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  ┌─ Header ────────────────────────────────────────────────┐│
│  │ Détails de la tournée                    🔵 En cours      ││
│  │ Vendredi 7 février 2026                                 ││
│  └──────────────────────────────────────────────────────────┘│
│                                                               │
│  ┌─ Stats Cards ───────────────────────────────────────────┐│
│  │ ┌─────────────┐  ┌─────────────┐  ┌──────────────┐      ││
│  │ │ 5 familles  │  │ 2/5 visites │  │  40%  prog   │      ││
│  │ └─────────────┘  └─────────────┘  └──────────────┘      ││
│  └──────────────────────────────────────────────────────────┘│
│                                                               │
│  ┌─ Main Content (2-Column) ──────────────────────────────┐│
│  │                                                          ││
│  │  ┌─ Left (2/3) ──────┐  ┌─ Right (1/3) ────────┐      ││
│  │  │ Familles à visiter│  │ [MAP PREVIEW]        │      ││
│  │  │ (5)               │  │                      │      ││
│  │  │                   │  │ Famille sélectionnée │      ││
│  │  │ ┌─────────────┐   │  │ • Famille Ben Ali    │      ││
│  │  │ │ 1 Ben Ali   │   │  │ • Tunis, Tunis       │      ││
│  │  │ │ Critique    │   │  │ [Voir le profil →]   │      ││
│  │  │ │ Tunis       │   │  │                      │      ││
│  │  │ │ 6 membres   │   │  │                      │      ││
│  │  │ │ À visiter   │   │  │                      │      ││
│  │  │ └─────────────┘   │  │                      │      ││
│  │  │                   │  │                      │      ││
│  │  │ ┌─────────────┐   │  │                      │      ││
│  ���  │ │ 2 Famille X │   │  │                      │      ││
│  │  │ │ Élevée      │   │  │                      │      ││
│  │  │ │ Ariana      │   │  │                      │      ││
│  │  │ │ 4 membres   │   │  │                      │      ││
│  │  │ │ À visiter   │   │  │                      │      ││
│  │  │ └─────────────┘   │  │                      │      ││
│  │  │ ...                │  │                      │      ││
│  │  └────────────────────┘  └──────────────────────┘      ││
│  │                                                          ││
│  └──────────────────────────────────────────────────────────┘│
│                                                               │
│  ┌─ Main CTA Buttons ──────────────────────────────────────┐│
│  │ ┌─────────────────┐  ┌─────────────────────────────┐   ││
│  │ │ → Naviguer      │  │ ✓ Enregistrer visite      │   ││
│  │ │ (Primary Blue)  │  │ (Secondary Outline)       │   ││
│  │ └─────────────────┘  └─────────────────────────────┘   ││
│  └──────────────────────────────────────────────────────────┘│
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Mobile Layout (< lg breakpoint)

```
┌──────────────────────────────┐
│ Détails de la tournée        │
│ Vendredi 7 février 2026      │
│                    🔵 En cours│
│                              │
│ ┌─ Stats (stacked) ────────┐│
│ │ 5 familles               ││
│ │ 2/5 visites complétées   ││
│ │ 40% progression          ││
│ └──────────────────────────┘│
│                              │
│ ┌─ Familles à visiter ──────┐│
│ │ (5)                      ││
│ │                          ││
│ │ ┌────────────────────┐   ││
│ │ │ 1 Ben Ali          │   ││
│ │ │ Critique • À visi- │   ││
│ │ │ Tunis • 6 membres  │   ││
│ │ └────────────────────┘   ││
│ │                          ││
│ │ ┌───────���────────────┐   ││
│ │ │ 2 Famille X        │   ││
│ │ │ Élevée • À visi-   │   ││
│ │ │ Ariana • 4 membres │   ││
│ │ └────────────────────┘   ││
│ │ ...                      ││
│ └──────────────────────────┘│
│                              │
│ ┌─ Map Preview ────────────┐│
│ │ [MAP PLACEHOLDER]        ││
│ └──────────────────────────┘│
│                              │
│ ┌─ Selected Family ─────────┐│
│ │ Famille Ben Ali           ││
│ │ Tunis, Tunis              ││
│ │ [Voir le profil →]        ││
│ └──────────────────────────┘│
│                              │
│ [Fixed Bottom Bar]           │
│ ┌──────────────────────────┐│
│ │ → Naviguer               ││
│ └──────────────────────────┘│
│ ┌──────────────────────────┐│
│ │ ✓ Enregistrer visite     ││
│ └──────────────────────────┘│
│                              │
└──────────────────────────────┘
```

## Family Card States

### Unvisited (Selectable)
```
┌─────────────────────────────┐
│ 1  Ben Ali                  │
│    Critique • À visiter     │
│    📍 Tunis, Tunis          │
│    👥 6 membres             │
└─────────────────────────────┘
```

### Selected
```
┌─────────────────────────────┐  ← primary/5 border
│ 1  Ben Ali                  │  ← primary/5 background
│    Critique • À visiter     │
│    📍 Tunis, Tunis          │
│    👥 6 membres             │
└─────────────────────────────┘
```

### Completed (Visité)
```
┌─────────────────────────────┐  ← emerald-200 border
│ ✓  Ben Ali                  │  ← emerald-50 background
│    Critique • ✓ Visité      │
│    📍 Tunis, Tunis          │
│    👥 6 membres             │
└─────────────────────────────┘
```

### Next to Visit (Highlighted)
```
┌─────────────────────────────┐  ← amber-300 border
│ 2  Famille X                │  ← amber-50 background
│    Élevée • À visiter       │
│    📍 Ariana, Ariana        │
│    👥 4 membres             │
└─────────────────────────────┘
```

## Button States

### "Naviguer" Button
```
Primary State (Enabled):
┌──────────────────────────┐
│ → Naviguer               │  ← bg-primary hover:bg-primary/90
│ (Blue with gradient)     │     text-white
└──────────────────────────┘

Disabled State (No families):
┌──────────────────────────┐
│ → Naviguer               │  ← opacity-50 cursor-not-allowed
│ (Faded)                  │
└──────────────────────────┘
```

### "Enregistrer Visite" Button
```
Enabled (Family Selected):
┌──────────────────────────┐
│ ✓ Enregistrer visite     │  ← variant="outline"
│ (Outline with border)    │     border-primary/20
└──────────────────────────┘

Disabled (No Family Selected):
┌──────────────────────────┐
│ ✓ Enregistrer visite     │  ← opacity-50 cursor-not-allowed
│ (Faded)                  │
└──────────────────────────┘
```

## Color Palette

| Element | Color | Usage |
|---------|-------|-------|
| Primary Button | `bg-primary` | "Naviguer" CTA |
| Secondary Button | `border-primary/20` | "Enregistrer visite" outline |
| Selected Card | `primary/5` | Family selection highlight |
| Completed Status | `emerald-600` | Visited badge/checkmark |
| Next to Visit | `amber-600` | Highlight next family |
| Critical Priority | `red-100/700` | High-urgency badge |
| High Priority | `amber-100/700` | Medium-urgency badge |
| Normal Priority | `emerald-100/700` | Standard badge |

## Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `< md` | Single column (mobile) |
| `md-lg` | Tablet optimized |
| `≥ lg` | 2-column (1/3 + 2/3) |

## Key Design Decisions

1. **2-Column Layout**: Families on left, map/context on right (desktop)
2. **Selectable Cards**: Click card to select, no inline buttons
3. **2 Main CTAs**: Only "Naviguer" and "Enregistrer visite" visible
4. **Status Badges**: Show priority and completion status inline
5. **Auto-Selection**: Next family auto-selects after visit registration
6. **Fixed Mobile Buttons**: Stay visible on mobile with pb-24 offset
7. **Clean Typography**: Use design system fonts and sizes
8. **Consistent Icons**: lucide-react throughout

