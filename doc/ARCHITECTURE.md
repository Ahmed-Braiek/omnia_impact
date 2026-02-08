# OMNIA Platform - Architecture & Component Structure

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   App Root (page.tsx)                   │
│                  ├─ AppProvider (Context)               │
│                  └─ AppContent (Router)                 │
└─────────────────────────────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                   ▼
   ┌─────────┐      ┌─────────────┐    ┌─────────────┐
   │  Auth   │      │  Main App   │    │ Navigation  │
   │ Context │      │   Logic     │    │  System     │
   └─────────┘      └─────────────┘    └─────────────┘
        │                  │                   │
        │                  │                   ▼
        │                  │          ┌─────────────────┐
        │                  ▼          │  Top Navigation │
        │         ┌──────────────┐    │  Bottom Nav     │
        │         │  Page Router │    └─────────────────┘
        │         └──────────────┘
        │                  │
        │    ┌─────────────┼─────────────┐
        │    │             │             │
        ▼    ▼             ▼             ▼
    ┌─────────────┐  ┌──────────┐  ┌──────────┐
    │   Login     │  │ Families │  │ Profile  │
    │   Screen    │  │ Screens  │  │ Screens  │
    └─────────────┘  └──────────┘  └──────────┘
         │                │
         │                ├─ List
         │                ├─ Profile
         │                ├─ Form
         │                └─ Visit Log
         │
         └─ Language Context (FR/EN/AR)
```

## 📁 File Organization

```
v0-project/
├── app/
│   ├── layout.tsx              # Root layout (metadata, fonts)
│   ├── page.tsx                # Main app entry point & router
│   ├── context.tsx             # Global app state & language
│   └── globals.css             # Design tokens & global styles
│
├── components/
│   ├── login-screen.tsx        # Authentication UI
│   ├── family-list-screen.tsx  # Search & filter families
│   ├── family-profile-screen.tsx # Family details & tabs
│   ├── family-form-screen.tsx  # Multi-step family creation
│   ├── visit-log-screen.tsx    # Record field visits
│   ├── placeholder-screens.tsx # Map, Dashboard, Profile
│   ├── top-bar.tsx             # Header navigation
│   ├── bottom-nav.tsx          # Mobile bottom navigation
│   └── priority-badge.tsx      # Priority indicator component
│
├── hooks/
│   └── use-translation.ts      # i18n hook
│
├── lib/
│   └── i18n.ts                 # Translation strings & utilities
│
├── public/
│   └── omnia-hero.jpg          # Hero image
│
├── OMNIA_README.md             # Main documentation
├── FEATURES_DEMO_GUIDE.md      # Complete feature walkthrough
├── ARCHITECTURE.md             # This file
└── package.json                # Dependencies
```

## 🔄 Data Flow

### 1. **User Authentication Flow**
```
User Input (Login)
        ↓
LoginScreen Component
        ↓
setUser() in AppContext
        ↓
isLoggedIn becomes true
        ↓
AppContent routes to appropriate screen
        ↓
Navigation available
```

### 2. **Language Switching Flow**
```
User clicks Language Button
        ↓
setLanguage() in AppContext
        ↓
All components reading from useApp()
get updated language value
        ↓
useTranslation() hook returns new translations
        ↓
Components re-render with new text
        ↓
RTL layout applied if Arabic
```

### 3. **Page Navigation Flow**
```
User clicks Navigation Item
        ↓
setCurrentPage() in AppContext
        ↓
AppContent checks currentPage value
        ↓
Renders appropriate screen component
        ↓
Screen loads with current user/language context
```

### 4. **Family Data Flow** (Mock)
```
FamilyListScreen
        ↓
Displays MOCK_FAMILIES array
        ↓
User clicks family card
        ↓
setCurrentPage('family-' + id)
        ↓
FamilyProfileScreen loads with correct data
        ↓
User can log visit or edit family
```

## 🎛️ State Management

### **AppContext (Global State)**
```typescript
interface AppContextType {
  language: Language;           // 'fr' | 'en' | 'ar'
  setLanguage: (lang) => void;
  
  user: User | null;            // Current logged-in user
  setUser: (user) => void;
  isLoggedIn: boolean;          // Derived from user
  
  currentPage: string;          // Page routing
  setCurrentPage: (page) => void;
}
```

### **Local Component State Examples**
- LoginScreen: username, password, rememberMe, role
- FamilyListScreen: searchTerm, filterPriority, filterLocation
- FamilyFormScreen: step, formData
- VisitLogScreen: date, aidTypes, quantity, notes

## 🧩 Component Hierarchy

### **Login Screen**
```
LoginScreen
├── Language Switcher (FR/EN/AR)
├── Logo & Mission
├── Role Selection
├── Form
│   ├── Username Input
│   ├── Password Input
│   └── Remember Me Checkbox
├── Login Button
└── Demo Hint
```

### **Family List Screen**
```
FamilyListScreen
├── TopBar
│   ├── Logo
│   ├── User Info
│   ├── Language Switcher
│   └── Logout Button
├── Header
├── Search Bar
├── Filters
│   ├── Priority Selector
│   └── Location Selector
├── Family Cards (Array)
│   ├── Name + Priority Badge
│   ├── Location
│   ├── Last Visit
│   └── Member Count
├── Floating Add Button (Mobile)
├── Add Button (Desktop)
└── BottomNav (Mobile Only)
```

### **Family Profile Screen**
```
FamilyProfileScreen
├── TopBar
├── Back Button
├── Header Card
│   ├── Name
│   ├── Reference Number
│   ├── Priority Badge
│   └── Quick Info (Location, Phone, Members)
├── Tab Navigation
│   ├── Overview Tab
│   │   ├── Family Members List
│   │   └── Medical Needs
│   ├── Visit History Tab
│   ├── Aids Received Tab
│   └── Notes Tab
├── Action Buttons
│   ├── Log a Visit
│   └── Edit Family
└── BottomNav
```

### **Family Form Screen**
```
FamilyFormScreen
├── TopBar
├── Back Button
├── Header
├── Progress Bar
├── Form Card
│   ├── Step 1: Admin Info
│   ├── Step 2: Social Situation
│   ├── Step 3: Family Members
│   ├── Step 4: Medical Needs
│   └── Step 5: Location & Notes
├── Navigation Buttons
│   ├── Previous
│   └── Next/Finish
├── Save Draft Button
└── BottomNav
```

### **Visit Log Screen**
```
VisitLogScreen
├── TopBar
├── Back Button
├── Header
├── Offline Status Indicator
├── Form Card
│   ├── Date Picker
│   ├── Aid Type Selection (Multi)
│   ├── Quantity Input
│   ├── Description Input
│   ├── Notes Textarea
│   └── Photo Upload
├── Action Buttons
│   ├── Save Visit
│   ├── Sync Later (if offline)
│   └── Cancel
└── BottomNav
```

## 🔌 Hooks & Utilities

### **useApp() Hook**
```typescript
// Access global app state
const { language, setLanguage, user, setUser, ... } = useApp();
```

### **useTranslation() Hook**
```typescript
// Get translated text based on current language
const t = useTranslation();
const label = t('families.title'); // "Familles" or "Families" or "الأسر"
```

## 🎨 Design Token System

### **CSS Variables (globals.css)**
```css
:root {
  /* Colors */
  --primary: 18 90% 58%;          /* Warm coral */
  --secondary: 36 100% 72%;       /* Golden yellow */
  --critical: 0 85% 60%;          /* Red */
  --high: 25 95% 60%;             /* Amber */
  --normal: 90 60% 60%;           /* Green */
  
  /* Neutrals */
  --background: 50 20% 97%;       /* Light warm bg */
  --foreground: 20 10% 15%;       /* Dark warm text */
  --muted: 50 15% 90%;            /* Soft gray */
  
  /* Components */
  --radius: 1rem;                 /* Border radius */
  
  /* Text colors */
  --primary-foreground: 0 0% 100%;
  --secondary-foreground: 20 10% 15%;
}
```

### **Usage in Components**
```jsx
// Using semantic tokens (not hard-coded colors)
<button className="bg-primary text-primary-foreground rounded-[--radius]">
  Click me
</button>
```

## 🌍 Internationalization Structure

### **i18n.ts Organization**
```typescript
export const translations: Record<Language, Record<string, string>> = {
  fr: {
    'nav.families': 'Familles',
    'nav.map': 'Carte',
    // ... all French translations
  },
  en: {
    'nav.families': 'Families',
    'nav.map': 'Map',
    // ... all English translations
  },
  ar: {
    'nav.families': 'الأسر',
    'nav.map': 'الخريطة',
    // ... all Arabic translations
  }
}
```

### **Translation Key Naming Convention**
- `nav.*` - Navigation items
- `auth.*` - Authentication screens
- `families.*` - Family list screen
- `family.*` - Family profile & form
- `visit.*` - Visit logging
- `priority.*` - Priority levels
- `common.*` - Shared UI elements

## 📱 Responsive Design Strategy

### **Mobile First**
```css
/* Mobile (default) */
.component { /* mobile styles */ }

/* Tablet/Desktop */
@media (min-width: 768px) {
  .component { /* desktop styles */ }
}
```

### **Key Breakpoints**
- **Mobile**: < 768px
  - Bottom navigation
  - Full-width cards
  - Floating action button
  - Stacked layouts

- **Desktop**: ≥ 768px
  - Top navigation
  - Wider cards with max-width
  - Top-right buttons
  - Side-by-side layouts

## 🔐 Security Considerations

### **Current Implementation (Demo)**
- No real authentication
- Mock user data
- Client-side only state

### **Production Recommendations**
- Use proper auth library (Auth.js, Firebase Auth, Clerk)
- Implement JWT tokens with HTTP-only cookies
- Secure API endpoints with rate limiting
- Validate all inputs server-side
- Use HTTPS only
- Implement CORS properly
- Add CSRF protection
- Sanitize user inputs

## 🚀 Scalability Considerations

### **Current**
- Client-side routing
- Mock data in components
- Local state management

### **Ready For**
- Server-side rendering (Next.js App Router)
- API integration
- Database (PostgreSQL, MongoDB, etc.)
- State management (Redux, Zustand, Recoil)
- Real-time features (WebSockets)
- Caching strategies (SWR, React Query)

## 📦 Dependencies

### **Core**
- Next.js 16+
- React 19+
- TypeScript

### **UI Components**
- Shadcn/ui components
- Lucide React icons
- Tailwind CSS

### **Optional (Ready to Add)**
- Supabase (database + auth)
- Leaflet / Google Maps (mapping)
- Recharts (dashboards)
- SWR / React Query (data fetching)

## 🧪 Testing Strategy

### **Unit Testing**
- Individual components
- Translation functions
- Context logic

### **Integration Testing**
- Navigation flow
- Language switching
- Form submission

### **E2E Testing**
- Complete user scenarios
- Mobile vs desktop
- All languages

### **Accessibility Testing**
- Color contrast
- Keyboard navigation
- Screen reader compatibility
- WCAG 2.1 Level AA

## 📊 Performance Optimization

### **Current**
- Client-side rendering with 'use client'
- Mock data (no network requests)
- Tailwind CSS (tree-shaked)
- Lazy component loading ready

### **Improvements for Production**
- Server-side rendering for initial load
- Image optimization
- Code splitting per route
- Caching headers
- CDN for static assets
- Compression (gzip/brotli)
- Lazy loading images
- Critical CSS extraction

## 🔄 Deployment Checklist

- [ ] Remove console.logs and debug statements
- [ ] Add real authentication
- [ ] Connect to database
- [ ] Add API endpoints
- [ ] Implement error boundary
- [ ] Add error logging (Sentry)
- [ ] Setup monitoring
- [ ] Performance audit
- [ ] Accessibility audit
- [ ] Security audit
- [ ] Load testing
- [ ] Setup CI/CD pipeline
- [ ] Domain setup
- [ ] SSL certificate
- [ ] Environment variables
- [ ] Database backups
- [ ] Rate limiting

---

**This architecture is designed to be flexible, scalable, and ready for production with minimal changes.**
