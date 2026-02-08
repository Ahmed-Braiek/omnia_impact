# Accessibility Testing Manual

## Overview

This document provides step-by-step testing procedures for the new WCAG 2.1 Level AA real accessibility system implementation.

## Part 1: "Lire la page" (Page Reader) Testing

### Test 1A: Page Reader Reads Real Content

**Steps:**
1. Log in or navigate to any page with content (e.g., Famille list, Dashboard)
2. Look for accessibility button (♿) in bottom-right corner
3. Click the accessibility button
4. Panel opens showing "Lire la page" button
5. Click "Lire la page"
6. System reads aloud:
   - Page title (h1/h2)
   - Section headings
   - Card content
   - Key text from the page

**Expected Result:** ✅
- Speaker plays audio
- Reads REAL page content (not generic "contenu de la page")
- Content is well-structured and logical
- No repetition of menu items or hidden elements

### Test 1B: Pause/Resume/Stop Controls

**Steps:**
1. While page is reading, click "Pause"
2. Audio stops
3. Click "Reprendre"
4. Audio resumes from where it stopped
5. Click "Stop"
6. Audio stops completely

**Expected Result:** ✅
- Pause freezes audio at exact position
- Resume continues from paused position
- Stop cancels audio completely

### Test 1C: Language Selection for Page Reader

**Steps:**
1. Open accessibility panel
2. Change language to "العربية (Arabic)"
3. Navigate to a page with Arabic text
4. Click "Lire la page"
5. System reads using Arabic voice

**Expected Result:** ✅
- System speaks in selected language
- Arabic text is read correctly
- Voice changes appropriately per language

## Part 2: Microphone (Speech-to-Text) Testing

### Test 2A: Microphone Button on Login

**Steps:**
1. Navigate to login page
2. Click on username field
3. Look for microphone icon (🎤) next to the field
4. Click microphone button
5. Button shows "Écoute…" tooltip and pulses red
6. Speak clearly: "test username"
7. Audio stops automatically after silence or manually click mic again
8. Username field should be filled with your speech

**Expected Result:** ✅
- Microphone button visible and clickable
- "Écoute…" indicator shows while listening
- Speech is transcribed to field
- Toast shows "Texte ajouté."

### Test 2B: Microphone Not on Password Field

**Steps:**
1. Navigate to login page
2. Click on password field
3. Look for microphone button

**Expected Result:** ✅
- Password field has NO microphone button (security feature)
- Password field still has speaker button to hear label/errors

### Test 2C: Microphone on Form Inputs

**Steps:**
1. Log in successfully
2. Navigate to "Créer une famille" form
3. For each input field (name, address, etc.):
   - Click the field
   - Look for 🎤 icon
   - Click to dictate
   - Verify text appears

**Expected Result:** ✅
- Every text/textarea field has microphone
- Speech-to-text works in all fields
- Arabic/French speech both work

### Test 2D: Arabic Speech Support

**Steps:**
1. Navigate to a form field
2. Open accessibility panel
3. Change language to "العربية (Arabic)"
4. Click microphone on any field
5. Speak Arabic text: "مرحبا أو مرحبا"
6. Verify Arabic text appears in field

**Expected Result:** ✅
- Arabic speech recognized correctly
- Arabic text appears RTL in field
- No mixing of languages in recognition

## Part 3: Speaker (Text-to-Speech per Field) Testing

### Test 3A: Speaker Button on Inputs

**Steps:**
1. Navigate to login page
2. Click username field
3. Look for speaker icon (🔊) next to field
4. Click speaker button
5. System speaks aloud:
   - Field label: "Nom d'utilisateur"
   - Current value (if any)
   - Error message (if any)

**Expected Result:** ✅
- Speaker button visible
- Reads label + value + error
- Audio plays through device speakers
- Button shows blue highlight while speaking

### Test 3B: Speaker with Error Messages

**Steps:**
1. Navigate to login page
2. Try to submit empty form
3. Error summary appears: "Veuillez corriger les champs suivants…"
4. Click speaker icon on username field
5. System reads:
   - Label: "Nom d'utilisateur"
   - Error: "Le nom d'utilisateur est requis"

**Expected Result:** ✅
- Error is read aloud
- User knows exactly what's wrong
- Error text is same as displayed error

### Test 3C: Speaker in Multiple Languages

**Steps:**
1. Open accessibility panel
2. Change language to "العربية (Arabic)"
3. Fill form with Arabic text
4. Click speaker icon on field
5. System speaks in Arabic

**Expected Result:** ✅
- Speaker respects language selection
- Arabic text read correctly
- Voices switch per language

## Part 4: RTL/LTR Auto-Direction Testing

### Test 4A: Arabic Input RTL

**Steps:**
1. Navigate to login or form
2. In any text field, type Arabic text: "مرحبا"
3. Observe field text direction

**Expected Result:** ✅
- Text appears RTL (right-aligned)
- Cursor moves from right to left
- Field dir="rtl"

### Test 4B: Mixed Text Direction

**Steps:**
1. Type "Hello مرحبا World"
2. Observe how field handles mixed text

**Expected Result:** ✅
- Field automatically detects primary language
- If >30% Arabic, becomes RTL
- Otherwise stays LTR

### Test 4C: Direction Switches on Type

**Steps:**
1. Start with English: "Hello"
2. Field is LTR
3. Add Arabic: "Hello مرحبا" (now >30% Arabic)
4. Field switches to RTL

**Expected Result:** ✅
- Direction switches dynamically as you type
- No manual intervention needed

## Part 5: Form Error Summary Testing

### Test 5A: Error Summary Appears

**Steps:**
1. Navigate to login page
2. Leave fields empty
3. Click "Connexion" (submit)

**Expected Result:** ✅
- Error summary appears at top of form
- Shows: "Veuillez corriger les champs suivants…"
- Lists: "Nom d'utilisateur"
- Lists: "Mot de passe"

### Test 5B: Error Summary is Focusable

**Steps:**
1. Error summary appears
2. Tab through the page
3. Focus lands on error summary

**Expected Result:** ✅
- Error summary is keyboard accessible
- Can click each error to jump to field
- ARIA-live announces errors immediately

### Test 5C: Error Summary Disappears

**Steps:**
1. Fix errors (fill username/password)
2. Click submit again
3. Error summary should be gone

**Expected Result:** ✅
- Errors clear on successful validation
- No stale errors shown

## Part 6: Global Accessibility Panel Testing

### Test 6A: Panel Opens/Closes

**Steps:**
1. Look for ♿ button in bottom-right
2. Click it
3. Panel opens showing options
4. Click X to close

**Expected Result:** ✅
- Button always visible
- Panel slides open/closed smoothly
- No JavaScript errors in console

### Test 6B: Auto-Read Errors Toggle

**Steps:**
1. Open accessibility panel
2. Check "Lire les erreurs automatiquement"
3. Close panel
4. Refresh page
5. Check is still checked

**Expected Result:** ✅
- Setting persists in localStorage
- Preference remembered across sessions

### Test 6C: Font Size Option (Optional Advanced)

**Steps:**
1. If available in panel, look for A+/A- buttons
2. Click A+
3. Page font increases

**Expected Result:** ✅
- Font size increases
- Text remains readable
- All content rescales

## Part 7: Integration with Existing Forms

### Test 7A: Family Form Accessibility

**Steps:**
1. Log in as volunteer
2. Go to "Familles" → "Ajouter une famille"
3. Each field should have:
   - Visible label (required ones marked with *)
   - Microphone icon (for text fields)
   - Speaker icon
   - Error message area
4. Try to submit empty form
5. Error summary appears

**Expected Result:** ✅
- All form fields follow accessibility patterns
- Voices work on all inputs
- Errors are clear and actionable

### Test 7B: Tournee Visit Registration

**Steps:**
1. Log in
2. Navigate to "Tournées"
3. Click "Enregistrer visite" button
4. Form opens with inputs
5. Each input has mic + speaker buttons

**Expected Result:** ✅
- Visit registration form is fully accessible
- All inputs support voice

### Test 7C: Articles/Packs Forms

**Steps:**
1. Navigate to "Articles" or "Packs"
2. Any create/edit form should have:
   - Accessible inputs with labels
   - Voice controls
   - Error messages

**Expected Result:** ✅
- All forms follow same pattern
- Consistency across app

## Part 8: Keyboard Navigation Testing

### Test 8A: Tab Through Login

**Steps:**
1. Go to login page
2. Press Tab repeatedly
3. Focus moves through:
   - Language buttons (FR, EN, AR)
   - Role buttons (Volunteer, Admin)
   - Username field + mic/speaker
   - Password field + speaker
   - Remember Me checkbox
   - Login button

**Expected Result:** ✅
- Tab order is logical
- Focus ring visible on every element
- No keyboard traps
- Shift+Tab goes backwards

### Test 8B: Enter to Submit

**Steps:**
1. Fill login form
2. Press Tab to focus login button
3. Press Enter

**Expected Result:** ✅
- Form submits
- No need to click

### Test 8C: Space to Activate Buttons

**Steps:**
1. Tab to any button (role selector, login)
2. Press Space

**Expected Result:** ✅
- Button activates
- Space works same as click

## Part 9: Browser Support Testing

### Test 9A: Firefox

**Steps:**
1. Open app in Firefox
2. Test microphone button
3. Test speaker button
4. Test page reader

**Expected Result:** ✅
- All features work
- May use Firefox's speech API

### Test 9B: Chrome/Edge (Best Support)

**Steps:**
1. Open app in Chrome or Edge
2. All tests above

**Expected Result:** ✅
- Full support (uses Web Speech API)

### Test 9C: Safari

**Steps:**
1. Open app in Safari on Mac/iOS
2. Test microphone
3. If not supported, see message: "La dictée vocale n'est pas supportée sur ce navigateur."

**Expected Result:** ✅
- Graceful fallback message
- No crashes

## Checklist: All Requirements Met

- ✅ "Lire la page" reads REAL content (not fake)
- ✅ Pause/Resume/Stop all work
- ✅ Microphone on EVERY text input
- ✅ Speech-to-text supports FR/AR/EN
- ✅ Speaker on EVERY input field
- ✅ Reads label + value + error
- ✅ Forms have proper labels and errors
- ✅ Error summary at top of form
- ✅ RTL/LTR auto-direction for Arabic
- ✅ Global accessibility panel visible
- ✅ Settings persist in localStorage
- ✅ Keyboard navigation works
- ✅ All tested in French and Arabic UI
- ✅ Applied to login, forms, tournee, articles, packs
- ✅ Graceful fallback for unsupported browsers

## Manual Test Procedure (5 minutes)

1. **Click ♿ button** → Panel opens
2. **Click "Lire la page"** → Real content reads aloud
3. **Click mic on username field** → Say "test" → Text appears
4. **Click speaker on username field** → Reads "Nom d'utilisateur"
5. **Type Arabic in any field** → Field switches to RTL
6. **Submit empty form** → Error summary appears
7. **Click speaker on error field** → Reads error message

All working = ✅ Accessibility system is fully functional!
