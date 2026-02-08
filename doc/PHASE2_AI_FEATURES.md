# OMNIA Phase 2 - AI Priority & Recommendation Engine

## Overview

Phase 2 extends the OMNIA platform with AI-driven intelligence for family prioritization. The system helps field workers decide who to help first, fairly and transparently, while ensuring human decision-making remains central.

---

## Core Components Added

### 1. AI Insights Panel (`ai-insights-panel.tsx`)

**Location**: Family Profile Screen - Overview Tab (top position)

**Features**:
- Displays AI Urgency Score (0-100)
- Shows current priority level (Critical/High/Normal) with color coding
- Recommends next actions (e.g., "Medical aid recommended")
- Suggests visit timeframe ("Visit recommended within 7 days")
- Button to view detailed calculation breakdown

**Design**:
- Warm gradient background (primary/10 to secondary/10)
- Card-based layout with icon
- Score visualization with progress bar
- White cards for different data sections

**Admin Features** (for Administrators only):
- "Human Adjustment" section
- Toggle to manually mark urgent or remove urgency
- Indicator when priority has been manually adjusted
- Three-action dropdown: Mark Urgent, Remove Urgency, Cancel

---

### 2. AI Explanation Modal (`ai-explanation-modal.tsx`)

**Trigger**: "Voir les détails du calcul" button on AI Insights Panel

**Content**:
- Title: "Comment cette priorité est-elle calculée ?"
- Non-technical explanation of the scoring methodology
- Visual breakdown of contributing factors:
  - Medical needs (35%)
  - Days since last visit (25%)
  - Vulnerable people presence (20%)
  - Family size (15%)
  - Manual flagging (5%)
- Each factor shown with weighted progress bars
- Ethical disclaimer: "AI recommendations assist human decision-making. Final decision rests with volunteers and coordinators."

**Design**:
- Full-screen modal (bottom sheet on mobile, centered on desktop)
- Clean typography with readable font sizes
- Color-coded progress bars matching priority levels
- Scrollable content for smaller screens

---

### 3. Visit Confirmation with AI Feedback (`visit-confirmation.tsx`)

**Trigger**: After completing visit logging form and saving

**Features**:
- Success confirmation icon
- Visit recorded message
- If priority changed:
  - Shows old and new priority side-by-side
  - Visual arrow indicating improvement/increase
  - Color-coded trending indicator (↓ for improvement, ↑ for increase)
  - Human-readable explanation of the change

**Design**:
- Card-based confirmation UI
- Large success checkmark
- Priority comparison with badges
- Info box explaining AI auto-update

---

### 4. AI-Aware Dashboard Placeholder

**Enhancement to**: Dashboard Screen

**New Elements**:
- "Families in critical situation detected by AI" section
- Preview of 3 critical families
- Color-coded marker legend explanation
- Visual hint about upcoming AI analytics

---

### 5. AI-Aware Map Placeholder

**Enhancement to**: Map Screen

**New Elements**:
- Marker color legend with AI explanation
- 🔴 Red = Critical (Situation critique)
- 🟠 Orange = High (Aide recommandée)
- 🟢 Green = Normal (Suivi régulier)
- Note about AI-prioritized locations

---

## Key Design Principles

### Transparency
- All scoring factors are visible and explainable
- Non-technical language used throughout
- Users can understand why a family was prioritized

### Trust & Reassurance
- Warm, professional color scheme
- Gradient accent for AI features (never cold/robotic)
- Human override always available for admins
- Ethical disclaimer prominently displayed

### Mobile-First
- Bottom sheet modals on small screens
- Touch-friendly interface (44px+ buttons)
- Readable font sizes (14px minimum body text)
- Clear visual hierarchy

### Multilingual & RTL-Ready
- All UI text in French by default
- Full translations for English and Arabic
- RTL layout support for Arabic speaker volunteers

---

## User Flows

### Volunteer Workflow
1. View Family List (AI priority scores visible on cards)
2. Click family → Family Profile
3. View Overview tab → See AI Insights Panel
4. Click "Voir les détails du calcul" → See modal explanation
5. Click "Enregistrer une visite" → Log visit
6. After save → See confirmation with priority change
7. Return to family profile

### Administrator Workflow
1. Same as volunteer, plus:
2. In AI Insights Panel → See "Ajustement humain" section
3. Toggle to mark urgent or remove urgency
4. System shows "Manually adjusted" indicator
5. Can override AI priority at any time

---

## Mock Data & Scoring

### Current Implementation

**Mock Scores** (for demonstration):
- Critical: 92/100
- High: 68/100
- Normal: 42/100

**Mock Priority Change** (on visit logging):
- Old: Critical → New: High
- Simulates improvement after aid delivery

### Customizable Factors

The `AIInsightsPanel` and `AIExplanationModal` can easily be adapted to real scoring logic:

```tsx
// In ai-insights-panel.tsx
const getRecommendedAction = () => {
  if (priority === 'critical') {
    return t('ai.medicalAidRecommended');
  }
  return t('ai.medicalAidRecommended');
};

// In ai-explanation-modal.tsx
const factors = [
  { label: t('ai.medicalNeeds'), weight: 35, bar: 'bg-critical' },
  { label: t('ai.daysSinceVisit'), weight: 25, bar: 'bg-high' },
  // ... easily customizable
];
```

---

## Translations Added

All Phase 2 UI text is fully translated (FR/EN/AR):

**French Labels** (ai.* namespace):
- `ai.insights` - "Analyse & Priorité IA"
- `ai.urgencyScore` - "Score d'urgence"
- `ai.scoreExplanation` - Full explanation
- `ai.viewCalculation` - "Voir les détails du calcul"
- `ai.howCalculated` - "Comment cette priorité est-elle calculée ?"
- `ai.humanAdjustment` - "Ajustement humain"
- `ai.markUrgent` - "Marquer comme urgent"
- `ai.removeUrgency` - "Retirer l'urgence"
- And many more...

---

## File Structure

```
components/
├── ai-insights-panel.tsx           # Main insights display
├── ai-explanation-modal.tsx        # Detailed scoring explanation
├── visit-confirmation.tsx          # Post-visit AI feedback
├── family-profile-screen.tsx       # (Updated) - integrated AI panel
├── visit-log-screen.tsx            # (Updated) - shows confirmation
└── placeholder-screens.tsx         # (Updated) - AI hints for future features

lib/
└── i18n.ts                         # (Updated) - added 25+ AI translations
```

---

## User Experience Flow

### Discovering AI Features

1. **Family List** → Priority badges already indicate AI scoring
2. **Family Profile** → AI Insights Panel visible prominently
3. **Curious User** → Clicks "Voir les détails du calcul"
4. **Modal Opens** → Transparent explanation of scoring factors
5. **User Understands** → "This is fair and explainable"
6. **Trust Builds** → User feels confident in recommendations

### Using AI in Decision-Making

1. **Volunteer Sees** → 3 families at top of list (marked Critical by AI)
2. **Volunteer Considers** → "Should I visit these first?"
3. **Volunteer Checks** → Opens each profile, reviews AI reasoning
4. **Volunteer Decides** → Makes their own choice (human final decision)
5. **Volunteer Acts** → Logs visit
6. **System Updates** → AI adjusts priority based on new information

### Admin Overriding AI

1. **Admin Reviews** → Family profile shows AI Insights Panel
2. **Admin Disagrees** → "I know this family needs urgent help"
3. **Admin Adjusts** → Clicks "Marquer comme urgent"
4. **System Records** → Shows "Manually adjusted" indicator
5. **Team Sees** → Next volunteer knows admin marked this critical

---

## Ethical Considerations

### Built-In Safeguards

1. **Transparency** - All factors explained clearly
2. **Human Override** - Admins can always override AI
3. **Documentation** - Manual adjustments are recorded
4. **No Blackbox** - Visual factor weights shown
5. **Disclaimer** - Ethical message on every explanation modal

### The Ethical Promise (Translated)

> "Les recommandations de l'IA assistent la décision humaine. La décision finale appartient aux bénévoles et coordinateurs."
>
> (AI recommendations assist human decision-making. Final decision rests with volunteers and coordinators.)

---

## Future Enhancements (Phase 3+)

### Dashboard Integration
- Real-time analytics of AI recommendations
- Family distribution by priority
- Time-to-visit metrics
- Comparison of AI vs. human decisions

### Map Integration
- Geographic clustering of critical families
- Route optimization for field visits
- Coverage analysis

### Backend Integration
- Real AI scoring engine (not mock data)
- Machine learning from historical visit data
- Predictive modeling for future needs
- Integration with external data sources

---

## Testing the Features

### Quick Demo (5 minutes)

1. **Login** → Use any username/password
2. **View Families** → See priority badges
3. **Click Famille Ahmed** → Opens profile
4. **See AI Panel** → Insights visible on Overview tab
5. **Click "Voir les détails"** → Modal opens with explanation
6. **Click "Enregistrer une visite"** → Go to visit log
7. **Fill Form** → Date, Aid type, Quantity
8. **Save** → Confirmation appears showing priority change
9. **Return** → Family profile updated (if admin)

### Testing Admin Features

1. **Switch Role** → Logout, login as administrator
2. **Open Family** → Same profile, but with admin section
3. **See Adjustment Panel** → "Ajustement humain" visible
4. **Toggle Priority** → Click "Marquer comme urgent"
5. **Confirm** → "Manually adjusted" indicator appears
6. **Satisfaction** → Human-in-the-loop working perfectly

---

## Accessibility Features

- **Large Text** - 16px minimum for body text
- **High Contrast** - All colors meet WCAG AA standards
- **Touch Targets** - 44px minimum button size
- **Color Not Alone** - Icons and text for priorities
- **RTL Support** - Arabic text flows correctly
- **Keyboard Nav** - All buttons keyboard accessible

---

## Performance Considerations

- Components use React hooks efficiently
- No unnecessary re-renders
- Modal animations use CSS transitions
- Lazy loading ready for large datasets

---

## Support & Maintenance

For updates or changes to AI features:

1. Update translations in `lib/i18n.ts`
2. Modify components in `components/ai-*.tsx`
3. Test in French, English, and Arabic
4. Verify RTL layout on mobile
5. Check admin role features work correctly

---

## Questions?

This Phase 2 implementation provides:
✅ Transparent AI prioritization
✅ Human-in-the-loop override capability
✅ Ethical design and messaging
✅ Multilingual support (FR/EN/AR)
✅ Mobile-first responsive interface
✅ Clear data visualization
✅ Trust-building through explanation

The system clearly communicates: **"This helps us decide fairly who to help first."**
