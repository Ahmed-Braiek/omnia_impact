# Accessibility Testing Checklist

## Quick Test Steps (5 minutes)

### 1. Keyboard Navigation
- [ ] Start at login page
- [ ] Press Tab 10 times
- [ ] Verify focus ring visible each time
- [ ] Press Shift+Tab to go backwards
- [ ] Test role selector buttons - should show focus ring
- [ ] Tab to username field
- [ ] Tab to password field
- [ ] Tab to login button
- [ ] **Result:** All elements reachable, focus always visible ✓

### 2. Form Errors
- [ ] Click Login button (empty form)
- [ ] Verify error summary appears at top
- [ ] Verify "Le nom d'utilisateur est requis" error shows
- [ ] Verify "Le mot de passe est requis" error shows
- [ ] Click on username error
- [ ] Verify focus moves to username field
- [ ] **Result:** Errors announced, focusable, clickable ✓

### 3. Login Success
- [ ] Type "test" in username
- [ ] Type "test" in password
- [ ] Click Login
- [ ] Verify page navigates to families page
- [ ] **Result:** Form submits and navigates ✓

### 4. Accessibility Button (Top Right)
- [ ] Look for icon next to logout button
- [ ] Click Accessibility button (universal symbol)
- [ ] Verify panel opens on right side
- [ ] **Result:** Panel opens ✓

### 5. Font Size Control
- [ ] In Accessibility panel, click "A Normale"
- [ ] Verify all text is normal size
- [ ] Click "A+ Grande"
- [ ] Verify all text increases
- [ ] Click "A++ Très grande"
- [ ] Verify all text increases more
- [ ] Reload page (F5)
- [ ] Verify large font size persisted
- [ ] **Result:** Font size changes persist across reload ✓

### 6. Read Aloud Feature
- [ ] Still in Accessibility panel
- [ ] Click "Lire la page" button
- [ ] Verify speaker icon and text appear
- [ ] Listen for audio output
- [ ] Click "Arrêter la lecture"
- [ ] Verify audio stops
- [ ] **Result:** Read aloud works ✓

### 7. RTL/LTR Auto-Detection
- [ ] Close Accessibility panel (X button)
- [ ] Look for any text input field
- [ ] Type "Hello" 
- [ ] Verify text is left-to-right
- [ ] Clear field
- [ ] Type "مرحبا" (Arabic: hello)
- [ ] Verify input direction changes to right-to-left
- [ ] **Result:** Auto-direction works ✓

### 8. Focus Styles
- [ ] Go to Login page
- [ ] Look at role selector buttons
- [ ] Tab to first button
- [ ] Verify clear blue/ring focus indicator
- [ ] Tab to language buttons
- [ ] Verify consistent focus ring style
- [ ] **Result:** All focus rings consistent and visible ✓

## Detailed Testing (15 minutes)

### Semantic HTML Check
Use browser DevTools (F12) → Inspector:
- [ ] Login form has proper labels
- [ ] Role selector is a fieldset/legend
- [ ] Buttons have correct element type
- [ ] Inputs have id and label htmlFor attributes

### ARIA Attributes Check
In DevTools → Inspector, click elements:
- [ ] Inputs have aria-required="true"
- [ ] Error messages have aria-invalid="true"
- [ ] Error summary has role="alert"
- [ ] Accessibility button has aria-pressed

### Screen Reader Test (Optional)
Windows: Use Narrator (Win + Ctrl + Enter)
Mac: Use VoiceOver (Cmd + Fn + F5)

- [ ] Press Tab and verify labels announced
- [ ] Submit empty form
- [ ] Verify error summary announced
- [ ] Listen for field error announcements

### Contrast Check
Using https://webaim.org/resources/contrastchecker/:
- [ ] Black text on white: PASS
- [ ] Error red (#DC2626) on white: PASS
- [ ] Primary color text on background: PASS

## Advanced Testing (30 minutes)

### Complete Form Flow
1. [ ] Open login page
2. [ ] Try to login with empty fields
3. [ ] Verify all errors show
4. [ ] Click error link
5. [ ] Verify field focused
6. [ ] Enter valid credentials
7. [ ] Submit
8. [ ] Verify success navigation

### Responsive Accessibility
- [ ] Test on mobile (F12 → responsive)
- [ ] Verify focus rings visible on mobile
- [ ] Verify buttons are large enough to tap
- [ ] Verify text readable at mobile size
- [ ] Tab navigation still works

### Motion Preference Test
In DevTools (DevTools menu → Rendering → Emulate CSS media feature prefers-reduced-motion):
- [ ] Select "prefers-reduced-motion: reduce"
- [ ] Any animations should disable/reduce
- [ ] Motion preference should stick

### Language Switching
- [ ] Click FR/EN/AR buttons
- [ ] Verify page direction changes with AR
- [ ] Verify all text translates (if implemented)
- [ ] Preference should persist

## Browser DevTools Accessibility Check

### Chrome/Edge
1. F12 → Lighthouse → Accessibility
2. Click "Analyze page load"
3. Review accessibility score and issues

### Firefox
1. F12 → Inspector → Accessibility tab
2. Check for accessibility issues
3. Review contrast and color issues

## Common Issues to Test For

### ❌ DO NOT ALLOW
- [ ] Elements not focusable via Tab
- [ ] Focus ring removed or invisible
- [ ] Inputs without labels
- [ ] Errors only shown in red (no text message)
- [ ] Required fields not marked
- [ ] Modal without focus management
- [ ] Images without alt text
- [ ] Semantic divs as buttons

### ✅ MUST HAVE
- [ ] Keyboard accessible (Tab + Enter)
- [ ] Visible focus indicator (blue ring)
- [ ] Form labels with htmlFor
- [ ] ARIA attributes when needed
- [ ] Error messages as text, not just color
- [ ] Helper text for complex fields
- [ ] Focus trapping in modals
- [ ] Alt text on images

## Pass/Fail Criteria

### MUST PASS (Critical)
- [ ] Keyboard navigation works (Tab, Shift+Tab, Enter)
- [ ] Focus rings always visible
- [ ] Form labels present
- [ ] Error messages announced
- [ ] RTL/LTR auto-detection works

### SHOULD PASS (Important)
- [ ] Font size control works
- [ ] Read aloud feature works
- [ ] Proper ARIA attributes
- [ ] Semantic HTML used
- [ ] Contrast meets WCAG AA

### NICE TO HAVE (Enhancement)
- [ ] High contrast mode
- [ ] Color blind friendly
- [ ] Skip to main content
- [ ] Breadcrumb navigation
- [ ] Reduced motion respected

## Accessibility Test Report Template

```markdown
# Accessibility Test Report
Date: ___________
Tester: ___________

## Summary
- Keyboard Navigation: ✓ PASS / ✗ FAIL
- Focus Management: ✓ PASS / ✗ FAIL
- Form Labels: ✓ PASS / ✗ FAIL
- Error Handling: ✓ PASS / ✗ FAIL
- Contrast: ✓ PASS / ✗ FAIL
- RTL/LTR: ✓ PASS / ✗ FAIL

## Issues Found
1. _______________________
2. _______________________

## Recommendations
1. _______________________
2. _______________________

## Overall Score: ___/10
```

## Quick Reference: Component Usage

### Login Form Pattern
```typescript
<AccessibleInput
  id="username"
  label="Username"
  type="text"
  error={errors.username}
  required
/>

<FormErrorSummary errors={errors} />
```

### Accessibility Panel Pattern
```typescript
const { accessibilityPanelOpen, setAccessibilityPanelOpen } = useApp();

<AccessibilityPanel
  isOpen={accessibilityPanelOpen}
  onClose={() => setAccessibilityPanelOpen(false)}
/>
```

### Auto-Direction Pattern
```typescript
const direction = useAutoDirection(userInput);

<textarea dir={direction} />
```

## Accessibility Audit Tools

- [WebAIM WAVE](https://wave.webaim.org/) - Visual feedback tool
- [axe DevTools](https://www.deque.com/axe/devtools/) - Browser extension
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Chrome built-in
- [NVDA Screen Reader](https://www.nvaccess.org/) - Free screen reader
- [Narrator](https://support.microsoft.com/en-us/windows/narrator-win-10-e8397a0d-6e89-f905-101a-54f41302b930) - Windows built-in

## Reference Standards

- [WCAG 2.1 Level AA](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Section 508](https://www.section508.gov/)
