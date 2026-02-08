# Phase 2 Quick Start Guide - AI Priority Engine

## Try It in 5 Minutes

### Step 1: Start the App
1. Open the v0 preview
2. You'll see the login screen

### Step 2: Login
- Username: `any text` (it's a demo)
- Password: `any text` (it's a demo)
- Role: Select "Bénévole" (Volunteer)
- Click "Se connecter"

### Step 3: See the AI Insights
1. You'll see 5 families listed
2. Notice the priority badges (🔴 Critical, 🟠 High, 🟢 Normal)
3. Click on **"Famille Ahmed"** (the critical one)
4. You're now in the Family Profile

### Step 4: Explore AI Panel
1. Look at the **Overview** tab (should be selected)
2. At the top, you'll see the **AI Insights Panel** with:
   - Brain icon 🧠
   - "Analyse & Priorité IA" heading
   - Score: **92/100**
   - Priority badge: **🔴 Critique**
   - Recommended action
   - "Voir les détails du calcul" button

### Step 5: See the Calculation
1. Click the **"Voir les détails du calcul"** button
2. A modal will open showing:
   - Title: "Comment cette priorité est-elle calculée ?"
   - 5 factors with visual bars:
     - Medical needs (35%)
     - Days since visit (25%)
     - Vulnerable people (20%)
     - Family size (15%)
     - Manual flagging (5%)
   - Ethical disclaimer about human decision-making

### Step 6: Record a Visit
1. Close the modal (click the X or outside)
2. Scroll down in the Overview tab
3. Click **"Enregistrer une visite"** button
4. You'll see the Visit Logging form:
   - Date field (today's date)
   - Aid type buttons (5 options)
   - Quantity field
   - Description field
   - Notes field
   - Photo upload
5. Fill in the form:
   - Select 1-2 aid types (click the buttons)
   - Enter quantity: "5"
   - Click **"Enregistrer la visite"**

### Step 7: See AI Feedback
1. A confirmation modal appears showing:
   - Success checkmark ✓
   - "Visite enregistrée"
   - Old priority: 🔴 Critical
   - Arrow → showing improvement
   - New priority: 🟠 High
   - Explanation of the change

### Step 8: Logout & Try Admin Features
1. Click back to family profile
2. Click user profile icon (top right)
3. Click "Se déconnecter"
4. Log back in as **"Administrateur"** role
5. Open **Famille Ahmed** again
6. In the AI Insights Panel, you'll now see:
   - **✋ Ajustement humain** section
   - "Marquer comme urgent" button
7. Click "Marquer comme urgent"
   - Choose between "Mark Urgent", "Remove Urgency", or "Cancel"
   - Click "Mark Urgent" → See "🔴 Critique" priority restored
   - Notice the "Ajustement manuel" indicator

### Step 9: Explore Other Screens
1. Click **Dashboard** in bottom nav
   - See "AI-detected critical families" section
   - Preview of 3 families needing attention
2. Click **Map** in bottom nav
   - See marker color legend
   - 🔴 Critical, 🟠 High, 🟢 Normal explanation

### Step 10: Try Other Languages
1. Click the language selector (top right, next to profile)
2. Select **English** or **العربية** (Arabic)
3. Notice all AI text updates:
   - "AI Analysis & Priority" (English)
   - "تحليل الذكاء الاصطناعي والأولوية" (Arabic)
4. In Arabic, layout flips to RTL (right-to-left)

---

## Key Features to Notice

### AI Transparency
- ✅ Every family has a visible priority score
- ✅ Users can understand *why* a family is prioritized
- ✅ Factors and weights are explained visually
- ✅ All in plain, non-technical language

### Human Control
- ✅ Admins can always override AI priority
- ✅ Manual changes are recorded and visible
- ✅ System is fair and transparent about priorities

### Real-World Impact
- ✅ When you log a visit, AI updates priority
- ✅ Helps with aid shows improvement (Critical → High)
- ✅ System learns and adapts to field reality

### Mobile-Friendly
- ✅ Works great on phones
- ✅ Touch buttons are large and easy to tap
- ✅ Modals slide up from bottom on mobile
- ✅ Text is large and readable

### Multilingual
- ✅ French, English, Arabic all supported
- ✅ Volunteer from any country
- ✅ RTL layout for right-to-left languages

---

## Core UI Components You'll See

### 1. AI Insights Panel
- **Where**: Family Profile → Overview tab (top)
- **What**: Shows AI score, priority, recommendations
- **Key Button**: "Voir les détails du calcul"
- **Admin Feature**: "Ajustement humain" section

### 2. AI Explanation Modal
- **Trigger**: Click "Voir les détails du calcul"
- **Shows**: Scoring factors, percentages, disclaimer
- **Design**: Full-screen on mobile, modal on desktop

### 3. Visit Confirmation
- **Trigger**: After saving a visit
- **Shows**: Old vs. new priority, shows improvement
- **Impact**: Demonstrates how visits change priorities

### 4. Dashboard Preview
- **Shows**: AI-detected critical families
- **Hint**: For Phase 3 analytics coming soon

### 5. Map Legend
- **Shows**: Color codes for priorities
- **Hint**: For Phase 3 map features coming soon

---

## Real-World Use Cases

### Scenario 1: Volunteer Planning Day
1. Open OMNIA app
2. Check family list (sorted by AI priority)
3. See "Famille Ahmed" is critical
4. Click profile → Read AI insights
5. Understand why: Medical needs + long time since visit
6. Plan to visit Ahmed's family first today
7. After visit, log it
8. App shows family improved to "High" priority
9. Next volunteer can see the latest status

### Scenario 2: Admin Overriding AI
1. Admin opens app
2. Sees AI marked "Famille Zahira" as High
3. But admin knows: "This family's situation changed - they need urgent help"
4. Clicks "Marquer comme urgent" in AI Insights Panel
5. Changes Zahira to Critical priority
6. App records: "Manually adjusted by admin"
7. Next volunteer sees Critical + note about manual adjustment
8. Team trusts the decision because it's transparent

### Scenario 3: Coordinator Analytics (Future)
1. In Phase 3, Dashboard will show:
   - How many families AI marked as Critical
   - How many volunteers agreed with AI
   - How many admins overrode AI (and why)
   - Trends: Are we helping the right families first?
2. Coordinator can tune the AI system over time
3. System learns from real-world field experience

---

## Translations Available

All text is translated to 3 languages:

### French (Français)
- Default language
- All humanitarian terms in French
- RTL support for future Arabic volunteers

### English (English)
- Full translation of all AI features
- Perfect for international teams

### Arabic (العربية)
- Complete translation
- RTL layout automatically activates
- Volunteers from Arab countries can use natively

**Try it**: Click language selector (top right) to switch instantly.

---

## Testing Checklist

- [ ] See family list with AI priority badges
- [ ] Click family → See AI Insights Panel
- [ ] Click "View Details" → Modal opens
- [ ] Read explanation → Understand 5 factors
- [ ] Log visit → Confirmation shows priority change
- [ ] Close confirmation → Back to family profile
- [ ] Login as admin → See human adjustment section
- [ ] Override priority → "Manually adjusted" indicator shows
- [ ] Check Dashboard → See critical families
- [ ] Check Map → See color legend
- [ ] Switch to English → Text updates
- [ ] Switch to Arabic → RTL layout activates

---

## Common Questions

### Q: Is this real AI?
**A**: Not yet! This is Phase 2 (UI/UX). The scores and factors are mock data for demonstration. Phase 3 will connect real AI backend.

### Q: Can volunteers really override?
**A**: Only administrators can override (see "Ajustement humain"). This ensures quality control while keeping transparency high.

### Q: How will this help in the field?
**A**: Volunteers prioritize families to help first. Instead of guessing, they see data-backed recommendations. They can still make their own decisions (human always decides).

### Q: What about privacy?
**A**: This is a local demo. In production, all volunteer and family data would be encrypted and secure. AI only sees aggregated, anonymized factors for scoring.

### Q: Can the AI make mistakes?
**A**: Absolutely! That's why humans can override. The system is designed with the assumption that humans know their communities best. AI assists, humans decide.

---

## What Happens Next (Phase 3)

Coming soon:
- 📊 Real dashboard with charts and analytics
- 🗺️ Interactive map with family locations
- 🤖 Real AI engine with machine learning
- 📈 Predictive insights
- 📱 Mobile app with offline support
- 🔗 Backend integration with real database

For now, enjoy exploring Phase 2 and seeing how AI can be used ethically in humanitarian work!

---

## Tips for Best Experience

1. **Try Both Roles**: Switch between volunteer and admin to see all features
2. **Read Everything**: Modal explanations are short and clear
3. **Use Mobile**: Open on phone to see mobile-optimized design
4. **Change Languages**: See how multilingual support works
5. **Explore All Tabs**: Overview, Visit History, Aids Received, Notes
6. **Try Dashboard & Map**: See hints about Phase 3 features
7. **Take Your Time**: The app is designed to build trust through transparency

---

## You're All Set! 🚀

Phase 2 of OMNIA is ready to explore. See how AI can help humanitarian field workers make fair, transparent, human-centered decisions about who needs help most.

**Happy exploring!**

For detailed technical documentation, see:
- `PHASE2_AI_FEATURES.md` - Complete feature documentation
- `PHASE2_IMPLEMENTATION_SUMMARY.md` - Implementation details
- `ARCHITECTURE.md` - System architecture
