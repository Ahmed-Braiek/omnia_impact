# OMNIA Platform - Component Usage Examples

Quick reference for using new accessible components in your forms.

---

## Speech-to-Text Components

### 1. Input with Speech Button

**Basic Usage:**
```tsx
import { InputWithSpeech } from '@/components/accessible/input-with-speech';

export function MyForm() {
  const [familyName, setFamilyName] = useState('');

  return (
    <InputWithSpeech
      id="family-name"
      label="Nom de la famille"
      placeholder="Dire ou taper le nom"
      value={familyName}
      onChange={(e) => setFamilyName(e.target.value)}
      language="fr"
    />
  );
}
```

**With All Props:**
```tsx
<InputWithSpeech
  id="family-name"
  label="Nom de la famille"
  placeholder="Dire ou taper"
  value={familyName}
  onChange={(e) => setFamilyName(e.target.value)}
  error={errors.familyName}
  required
  disabled={false}
  language="fr" // 'fr', 'ar', 'en'
  helperText="Vous pouvez parler ou taper"
  className="custom-class"
/>
```

---

### 2. Textarea with Speech Button

**Basic Usage:**
```tsx
import { TextareaWithSpeech } from '@/components/accessible/textarea-with-speech';

export function NotesForm() {
  const [notes, setNotes] = useState('');

  return (
    <TextareaWithSpeech
      id="visit-notes"
      label="Notes de visite"
      placeholder="Dire ou taper les observations"
      value={notes}
      onChange={(e) => setNotes(e.target.value)}
      language="fr"
    />
  );
}
```

**Complete Example with Error:**
```tsx
<TextareaWithSpeech
  id="visit-notes"
  label="Notes de visite"
  placeholder="Dire ou taper"
  value={notes}
  onChange={(e) => setNotes(e.target.value)}
  error={errors.notes}
  required
  language="fr"
  helperText="Maximum 500 caractères"
  rows={4}
/>
```

---

### 3. Direct Speech Button

**For Custom Inputs:**
```tsx
import { SpeechButton } from '@/components/accessible/speech-button';

export function CustomForm() {
  const [text, setText] = useState('');

  const handleSpeechResult = (spokenText: string) => {
    setText(spokenText);
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Dire ou taper"
      />
      <SpeechButton
        onResult={handleSpeechResult}
        language="ar" // Auto-detect if not set
      />
    </div>
  );
}
```

---

### 4. Using useSpeech Hook Directly

**Advanced Usage:**
```tsx
import { useSpeech } from '@/hooks/use-speech';

export function AdvancedForm() {
  const { 
    isListening, 
    transcript, 
    startListening, 
    stopListening,
    error,
    supportedLanguages
  } = useSpeech();

  const handleStart = async () => {
    const language = await navigator.language;
    await startListening(language);
  };

  return (
    <div>
      <button onClick={handleStart} disabled={isListening}>
        {isListening ? 'Listening...' : 'Start'}
      </button>
      <button onClick={stopListening} disabled={!isListening}>
        Stop
      </button>
      {error && <p className="text-red-600">{error}</p>}
      {transcript && <p>{transcript}</p>}
    </div>
  );
}
```

---

## Accessible Form Components

### 1. Accessible Input

**Basic Usage:**
```tsx
import { AccessibleInput } from '@/components/accessible/accessible-input';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  return (
    <AccessibleInput
      id="email"
      label="Email"
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      error={errors.email}
      required
    />
  );
}
```

---

### 2. Accessible Select

**Usage:**
```tsx
import { AccessibleSelect } from '@/components/accessible/accessible-select';

export function PriorityForm() {
  const [priority, setPriority] = useState('normal');

  return (
    <AccessibleSelect
      id="priority"
      label="Priorité"
      value={priority}
      onChange={(value) => setPriority(value)}
      options={[
        { value: 'critical', label: 'Critique' },
        { value: 'high', label: 'Élevée' },
        { value: 'normal', label: 'Normale' }
      ]}
      required
    />
  );
}
```

---

### 3. Accessible Textarea

**Usage:**
```tsx
import { AccessibleTextarea } from '@/components/accessible/accessible-textarea';

export function DescriptionForm() {
  const [description, setDescription] = useState('');

  return (
    <AccessibleTextarea
      id="description"
      label="Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      rows={5}
      helperText="Décrivez la situation en détail"
    />
  );
}
```

---

### 4. Form Error Summary

**Usage:**
```tsx
import { FormErrorSummary } from '@/components/accessible/form-error-summary';

export function MyForm() {
  const [errors, setErrors] = useState({
    email: 'Email is required',
    password: 'Password must be at least 8 characters'
  });

  const handleFieldClick = (fieldName) => {
    const field = document.getElementById(fieldName);
    field?.focus();
  };

  return (
    <div>
      <FormErrorSummary
        errors={errors}
        onFieldClick={handleFieldClick}
      />
      
      {/* Form fields below */}
      <input id="email" type="email" />
      <input id="password" type="password" />
    </div>
  );
}
```

---

## Accessibility Hook

### useSpeech Hook

**Detect Reduced Motion:**
```tsx
import { usePrefersReducedMotion } from '@/hooks/use-accessibility';

export function AnimatedComponent() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className={prefersReducedMotion ? '' : 'animate-fade'}>
      Content
    </div>
  );
}
```

**Auto Detect Direction:**
```tsx
import { useAutoDirection } from '@/hooks/use-accessibility';

export function TextComponent({ text }) {
  const direction = useAutoDirection(text);

  return (
    <div style={{ direction }}>
      {text}
    </div>
  );
}
```

**Manage Form Errors:**
```tsx
import { useFormErrors } from '@/hooks/use-accessibility';

export function FormWithErrors() {
  const { errors, addError, clearErrors } = useFormErrors();

  const handleSubmit = (e) => {
    e.preventDefault();
    clearErrors();
    
    if (!email) addError('email', 'Email required');
    if (!password) addError('password', 'Password required');
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form with FormErrorSummary */}
    </form>
  );
}
```

---

## Real-World Examples

### Family Form with Speech & Accessibility

```tsx
'use client';

import { useState } from 'react';
import { InputWithSpeech } from '@/components/accessible/input-with-speech';
import { TextareaWithSpeech } from '@/components/accessible/textarea-with-speech';
import { AccessibleSelect } from '@/components/accessible/accessible-select';
import { FormErrorSummary } from '@/components/accessible/form-error-summary';
import { useFormErrors } from '@/hooks/use-accessibility';

export function FamilyForm() {
  const [familyName, setFamilyName] = useState('');
  const [address, setAddress] = useState('');
  const [priority, setPriority] = useState('normal');
  const [notes, setNotes] = useState('');
  const { errors, addError, clearErrors } = useFormErrors();

  const handleSubmit = (e) => {
    e.preventDefault();
    clearErrors();

    if (!familyName) addError('familyName', 'Family name required');
    if (!address) addError('address', 'Address required');

    if (Object.keys(errors).length === 0) {
      console.log('Form valid, submit');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormErrorSummary
        errors={errors}
        onFieldClick={(field) => document.getElementById(field)?.focus()}
      />

      <InputWithSpeech
        id="familyName"
        label="Nom de la famille"
        value={familyName}
        onChange={(e) => setFamilyName(e.target.value)}
        error={errors.familyName}
        required
        language="fr"
      />

      <InputWithSpeech
        id="address"
        label="Adresse"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        error={errors.address}
        required
        language="fr"
      />

      <AccessibleSelect
        id="priority"
        label="Priorité"
        value={priority}
        onChange={setPriority}
        options={[
          { value: 'critical', label: 'Critique' },
          { value: 'high', label: 'Élevée' },
          { value: 'normal', label: 'Normale' }
        ]}
      />

      <TextareaWithSpeech
        id="notes"
        label="Notes additionnelles"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        language="fr"
        rows={4}
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Save Family
      </button>
    </form>
  );
}
```

---

## Integration Checklist

When adding speech to existing forms:
- [ ] Import `InputWithSpeech` or `TextareaWithSpeech`
- [ ] Add `language` prop (auto-detects if omitted)
- [ ] Keep existing `id`, `label`, `value`, `onChange`
- [ ] Test speech in target languages
- [ ] Verify microphone permissions
- [ ] Test error handling
- [ ] Check accessibility with screen reader

---

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Speech API | ✅ 25+ | ⚠️ 78+ | ✅ 14+ | ✅ 79+ |
| Web Audio API | ✅ | ✅ | ✅ | ✅ |
| Accessibility | ✅ | ✅ | ✅ | ✅ |

⚠️ = Limited support

---

## Performance Tips

1. **Lazy Load Speech:** Only initialize when user interacts
2. **Clear Old Transcripts:** Stop listening between inputs
3. **Use Language Preference:** Save user's preferred language
4. **Cache Results:** Store frequently spoken phrases
5. **Test Network:** Speech works better with good connection

---

## Troubleshooting

### Speech not working?
1. Check `useSpeech` is imported
2. Verify browser supports Web Speech API
3. Allow microphone permissions
4. Check internet connection
5. Try different browser

### Form errors not showing?
1. Verify `FormErrorSummary` is rendered
2. Check `errors` object is populated
3. Ensure field IDs match error keys
4. Test with console.log

### Accessibility issues?
1. Test with keyboard Tab navigation
2. Use screen reader to verify labels
3. Check focus rings visible
4. Verify color contrast

---

## Additional Resources

- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Accessible Forms](https://www.a11y-101.com/design/form-design)

---

**Last Updated:** February 7, 2026
**Framework:** Next.js 16 + React 19
**Status:** Production Ready
