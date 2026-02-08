'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export type PageReaderLanguage = 'ar' | 'ar-TN' | 'fr' | 'fr-FR' | 'en' | 'en-US' | 'auto';

interface UsePageReaderOptions {
  defaultLanguage?: PageReaderLanguage;
}

export function usePageReader(options?: UsePageReaderOptions) {
  const [isReading, setIsReading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<PageReaderLanguage>(
    options?.defaultLanguage || 'ar'
  );
  const synth = useRef<SpeechSynthesis | null>(null);
  const currentUtterance = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synth.current = window.speechSynthesis;
    }
  }, []);

  /**
   * Extract and format text content intelligently
   */
  const extractContentBySelector = useCallback(
    (selectors: string[], limit?: number): string[] => {
      const elements = document.querySelectorAll(selectors.join(','));
      const texts: string[] = [];

      elements.forEach((el) => {
        const text = el.textContent?.trim();
        if (
          text &&
          text.length > 2 &&
          text.length < 500 &&
          !text.match(/^\d+$/)
        ) {
          texts.push(text);
        }
        if (limit && texts.length >= limit) return;
      });

      return texts.slice(0, limit);
    },
    []
  );

/**
 * Get appropriate greeting and punctuation for language
 */
const getLanguageStrings = useCallback((lang: PageReaderLanguage) => {
  const langMap: Record<PageReaderLanguage, { greeting: string; formText: string; requiredLabel: string; fields: string; errors: string; sections: string; stats: string; actions: string; loadFailed: string }> = {
    ar: {
      greeting: 'مرحبا بك في صفحة',
      formText: 'تحتوي هذه الصفحة على نموذج يحتوي على',
      requiredLabel: 'حقول مطلوبة',
      fields: 'الحقول المراد ملؤها هي',
      errors: 'تنبيه',
      sections: 'الأقسام الرئيسية في هذه الصفحة هي',
      stats: 'معلومات مهمة',
      actions: 'الإجراءات المتاحة',
      loadFailed: 'فشل تحميل الصفحة. يرجى التحقق من المحتوى.',
    },
    'ar-TN': {
      greeting: 'مرحبا بك في صفحة',
      formText: 'هذي الصفحة فيها فورما فيها',
      requiredLabel: 'حقول اجباري',
      fields: 'الحقول اللي خصك تملى هيا',
      errors: 'تحذير',
      sections: 'الأقسام الرئيسية فالصفحة هيا',
      stats: 'معلومات مهمة',
      actions: 'الإجراءات اللي متاحة',
      loadFailed: 'ما تنجح الصفحة. شوف المحتوى.',
    },
    fr: {
      greeting: 'Bienvenue sur la page',
      formText: 'Cette page contient un formulaire avec',
      requiredLabel: 'champs obligatoires',
      fields: 'Les champs à remplir sont',
      errors: 'Attention',
      sections: 'Les principales sections de cette page sont',
      stats: 'Informations importantes',
      actions: 'Actions disponibles',
      loadFailed: 'Page chargée. Veuillez vérifier le contenu.',
    },
    'fr-FR': {
      greeting: 'Bienvenue sur la page',
      formText: 'Cette page contient un formulaire avec',
      requiredLabel: 'champs obligatoires',
      fields: 'Les champs à remplir sont',
      errors: 'Attention',
      sections: 'Les principales sections de cette page sont',
      stats: 'Informations importantes',
      actions: 'Actions disponibles',
      loadFailed: 'Page chargée. Veuillez vérifier le contenu.',
    },
    en: {
      greeting: 'Welcome to the page',
      formText: 'This page contains a form with',
      requiredLabel: 'required fields',
      fields: 'The fields to fill are',
      errors: 'Alert',
      sections: 'The main sections of this page are',
      stats: 'Important information',
      actions: 'Available actions',
      loadFailed: 'Page loaded. Please check the content.',
    },
    'en-US': {
      greeting: 'Welcome to the page',
      formText: 'This page contains a form with',
      requiredLabel: 'required fields',
      fields: 'The fields to fill are',
      errors: 'Alert',
      sections: 'The main sections of this page are',
      stats: 'Important information',
      actions: 'Available actions',
      loadFailed: 'Page loaded. Please check the content.',
    },
    auto: {
      greeting: 'Bienvenue',
      formText: 'This page contains a form with',
      requiredLabel: 'required fields',
      fields: 'The fields to fill are',
      errors: 'Alert',
      sections: 'The main sections are',
      stats: 'Important information',
      actions: 'Available actions',
      loadFailed: 'Page loaded. Please check content.',
    },
  };
  return langMap[lang] || langMap.fr;
}, []);

/**
 * Build a coherent, natural-sounding paragraph from page content
 */
const buildCoherentScript = useCallback((): string => {
  const mainContent =
    document.querySelector('main') ||
    document.querySelector('[role="main"]') ||
    document.querySelector('[class*="container"]') ||
    document.body;

  if (!mainContent) {
    return getLanguageStrings(currentLanguage).loadFailed;
  }

  const strings = getLanguageStrings(currentLanguage);
  const script: string[] = [];

  // 1. Page title
  const titleEl = mainContent.querySelector('h1');
  const titleText = titleEl?.textContent?.trim();
  if (titleText) {
    script.push(`${strings.greeting} ${titleText}.`);
  }

  // 2. Main description or introduction
  const introElements = mainContent.querySelectorAll('h1 ~ p:first-of-type');
  if (introElements.length > 0) {
    const intro = introElements[0]?.textContent?.trim();
    if (intro && intro.length > 10 && intro.length < 300) {
      script.push(`${intro}`);
    }
  }

  // 3. Form analysis
  const forms = mainContent.querySelectorAll('form');
  forms.forEach((form) => {
    const inputs = form.querySelectorAll(
      'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), textarea, select'
    );
    const requiredInputs = Array.from(inputs).filter(
      (input) =>
        input.hasAttribute('required') ||
        input.getAttribute('aria-required') === 'true'
    );

    if (inputs.length > 0) {
      const fieldCount = inputs.length;
      const formText = `${strings.formText} ${fieldCount} ${fieldCount > 1 ? 'champs' : 'champ'}`;
      if (requiredInputs.length > 0) {
        const requiredCount = requiredInputs.length;
        script.push(
          `${formText}, ${requiredCount} ${strings.requiredLabel}.`
        );
      } else {
        script.push(`${formText}.`);
      }
    }

    // Important form fields
    const labels = form.querySelectorAll('label');
    const fieldNames: string[] = [];
    labels.forEach((label, idx) => {
      if (idx > 10) return; // Limit to 10 fields
      const text = label.textContent?.trim()?.replace(/[\*\s]+$/, '');
      if (text && text.length > 1) {
        fieldNames.push(text);
      }
    });

    if (fieldNames.length > 0) {
      script.push(
        `${strings.fields} : ${fieldNames.join(', ')}.`
      );
    }
  });

  // 4. Error messages
  const alerts = mainContent.querySelectorAll(
    '[role="alert"], [aria-live="assertive"], .error, [class*="error"]'
  );
  const errorMessages: string[] = [];
  alerts.forEach((alert) => {
    const text = alert.textContent?.trim();
    if (text && text.length > 2 && text.length < 200) {
      errorMessages.push(text);
    }
  });

  if (errorMessages.length > 0) {
    script.push(`${strings.errors} : ${errorMessages.join('. ')}`);
  }

  // 5. Main sections
  const sectionHeadings = extractContentBySelector(['h2', 'h3'], 6);
  if (sectionHeadings.length > 0) {
    script.push(
      `${strings.sections} : ${sectionHeadings.join(', ')}.`
    );
  }

  // 6. Key statistics or important info
  const stats = extractContentBySelector(
    ['[class*="stat"]', '[class*="badge"]', '[class*="metric"]'],
    4
  );
  if (stats.length > 0) {
    script.push(`${strings.stats} : ${stats.join(', ')}.`);
  }

  // 7. Call-to-action buttons
  const buttons = mainContent.querySelectorAll(
    'button:not([type="button"]), a[role="button"], [class*="btn-primary"]'
  );
  const actions: string[] = [];
  Array.from(buttons)
    .slice(0, 4)
    .forEach((btn) => {
      const text = btn.textContent?.trim();
      if (text && text.length > 1 && text.length < 50) {
        actions.push(text);
      }
    });

  if (actions.length > 0) {
    script.push(
      `${strings.actions} : ${actions.join(', ')}.`
    );
  }

  // Filter empty and build final paragraph
  const finalScript = script
    .filter((s) => s && s.length > 3)
    .filter((s, idx, arr) => arr.indexOf(s) === idx)
    .join(' ');

  if (!finalScript || finalScript.length < 10) {
    return strings.loadFailed;
  }

  return finalScript;
}, [currentLanguage, extractContentBySelector, getLanguageStrings]);

  /**
   * Get voice for language
   */
  const getVoiceForLanguage = useCallback((lang: PageReaderLanguage): SpeechSynthesisVoice | null => {
    if (!synth.current) return null;

    const voices = synth.current.getVoices();
    let targetLang = lang;

    // Normalize language codes
    if (lang === 'ar' || lang === 'ar-TN') {
      targetLang = 'ar';
    } else if (lang === 'fr' || lang === 'fr-FR') {
      targetLang = 'fr';
    } else if (lang === 'en' || lang === 'en-US') {
      targetLang = 'en';
    }

    // Try exact match first
    let voice = voices.find((v) => v.lang.toLowerCase().startsWith(targetLang));

    // Try partial match
    if (!voice) {
      voice = voices.find((v) =>
        v.lang.toLowerCase().includes(targetLang)
      );
    }

    // Fallback to first available
    return voice || voices[0] || null;
  }, []);

  /**
   * Start reading page with coherent content
   */
  const readPage = useCallback(
    (language?: PageReaderLanguage) => {
      if (!synth.current) return;

      const lang = language || currentLanguage;
      setCurrentLanguage(lang);

      // Cancel any ongoing speech
      synth.current.cancel();
      isSpeakingRef.current = false;
      setIsReading(false);
      setIsPaused(false);

      // Build coherent script
      const script = buildCoherentScript();

      // Create utterance
      const utterance = new SpeechSynthesisUtterance(script);

      // Map language for speech synthesis
      const langMap: Record<PageReaderLanguage, string> = {
        ar: 'ar-SA',
        'ar-TN': 'ar-SA',
        fr: 'fr-FR',
        'fr-FR': 'fr-FR',
        en: 'en-US',
        'en-US': 'en-US',
        auto: 'fr-FR',
      };

      utterance.lang = langMap[lang];
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      // Set voice
      const voice = getVoiceForLanguage(lang);
      if (voice) {
        utterance.voice = voice;
      }

      // Event handlers
      utterance.onstart = () => {
        setIsReading(true);
        setIsPaused(false);
        isSpeakingRef.current = true;
      };

      utterance.onend = () => {
        setIsReading(false);
        setIsPaused(false);
        isSpeakingRef.current = false;
      };

      utterance.onerror = (event) => {
        console.error('[PageReader] Speech error:', event);
        setIsReading(false);
        setIsPaused(false);
        isSpeakingRef.current = false;
      };

      currentUtterance.current = utterance;
      synth.current.speak(utterance);
    },
    [currentLanguage, buildCoherentScript, getVoiceForLanguage]
  );

  const isSpeakingRef = useRef(false);

  const pause = useCallback(() => {
    if (synth.current && isReading) {
      synth.current.pause();
      setIsPaused(true);
    }
  }, [isReading]);

  const resume = useCallback(() => {
    if (synth.current && isPaused) {
      synth.current.resume();
      setIsPaused(false);
    }
  }, [isPaused]);

  const stop = useCallback(() => {
    if (synth.current) {
      synth.current.cancel();
      setIsReading(false);
      setIsPaused(false);
      isSpeakingRef.current = false;
    }
  }, []);

  /**
   * Extract raw page content for preview/analysis
   */
  const extractPageContent = useCallback((): string => {
    const mainContent =
      document.querySelector('main') ||
      document.querySelector('[role="main"]') ||
      document.querySelector('[class*="container"]') ||
      document.body;

    if (!mainContent) return '';

    const texts: string[] = [];

    // Get all text nodes
    const walker = document.createTreeWalker(
      mainContent,
      NodeFilter.SHOW_TEXT,
      null
    );

    let node: Text | null;
    while ((node = walker.nextNode() as Text | null)) {
      const text = node.textContent?.trim();
      if (text && text.length > 2 && text.length < 1000) {
        texts.push(text);
      }
    }

    return texts.join(' ');
  }, []);

  return {
    readPage,
    pause,
    resume,
    stop,
    isReading,
    isPaused,
    currentLanguage,
    setCurrentLanguage,
    buildCoherentScript,
    getScript: buildCoherentScript,
    extractPageContent,
  };
}
