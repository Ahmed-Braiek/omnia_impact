/**
 * Translation Service with Free API Support
 * Supports: MyMemory (no key required) + DeepL Free (optional key)
 * Languages: Arabic (AR), French (FR), English (EN)
 */

export type Language = 'ar' | 'fr' | 'en';
export type TranslationProvider = 'MYMEMORY' | 'DEEPL' | 'AUTO';

interface TranslationOptions {
  sourceLang?: Language;
  targetLang: Language;
  provider?: TranslationProvider;
}

interface TranslationResult {
  text: string;
  sourceLang: Language;
  targetLang: Language;
  provider: string;
  cached: boolean;
}

/**
 * Simple in-memory cache for translations
 */
const translationCache = new Map<string, string>();

/**
 * Detect language from text (simple heuristic)
 */
export function detectLanguage(text: string): Language {
  // Arabic detection
  const arabicRegex = /[\u0600-\u06FF]/;
  if (arabicRegex.test(text)) {
    return 'ar';
  }

  // French detection (common words)
  const frenchWords =
    /\b(le|la|les|de|un|une|des|et|ou|mais|est|sont|être|avoir)\b/i;
  if (frenchWords.test(text)) {
    return 'fr';
  }

  // Default to English
  return 'en';
}

/**
 * MyMemory Translation API (Free, no key required)
 * Docs: https://mymemory.translated.net/
 */
async function translateWithMyMemory(
  text: string,
  sourceLang: Language,
  targetLang: Language
): Promise<string> {
  if (sourceLang === targetLang) return text;

  const cacheKey = `mm_${sourceLang}_${targetLang}_${text}`;
  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)!;
  }

  try {
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`,
      { 
        method: 'GET',
        timeout: 10000 
      }
    );

    if (!response.ok) {
      throw new Error(`MyMemory API error: ${response.status}`);
    }

    const data = (await response.json()) as {
      responseStatus: number;
      responseData: { translatedText: string };
    };

    if (data.responseStatus === 200) {
      const translated = data.responseData.translatedText;
      translationCache.set(cacheKey, translated);
      return translated;
    }

    throw new Error('MyMemory: Translation failed');
  } catch (error) {
    console.error('[Translation] MyMemory error:', error);
    throw error;
  }
}

/**
 * DeepL Translation API (Free tier, requires DEEPL_API_KEY)
 * Docs: https://www.deepl.com/docs-api/
 */
async function translateWithDeepL(
  text: string,
  sourceLang: Language,
  targetLang: Language
): Promise<string> {
  if (sourceLang === targetLang) return text;

  const apiKey = process.env.NEXT_PUBLIC_DEEPL_API_KEY;
  if (!apiKey) {
    throw new Error('DeepL API key not configured');
  }

  const cacheKey = `deepl_${sourceLang}_${targetLang}_${text}`;
  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)!;
  }

  try {
    // Map our language codes to DeepL codes
    const deepLLangMap: Record<Language, string> = {
      ar: 'AR', // DeepL might not support Arabic, fallback handled below
      fr: 'FR',
      en: 'EN-US',
    };

    const targetCode = deepLLangMap[targetLang];
    const sourceCode = deepLLangMap[sourceLang];

    const response = await fetch('https://api-free.deepl.com/v1/translate', {
      method: 'POST',
      headers: {
        'Authorization': `DeepL-Auth-Key ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: [text],
        target_lang: targetCode,
        source_lang: sourceCode,
      }),
    });

    if (!response.ok) {
      throw new Error(`DeepL API error: ${response.status}`);
    }

    const data = (await response.json()) as {
      translations: Array<{ text: string }>;
    };

    if (data.translations && data.translations.length > 0) {
      const translated = data.translations[0].text;
      translationCache.set(cacheKey, translated);
      return translated;
    }

    throw new Error('DeepL: No translations returned');
  } catch (error) {
    console.error('[Translation] DeepL error:', error);
    throw error;
  }
}

/**
 * Main translation function with automatic fallback
 */
export async function translate(
  text: string,
  options: TranslationOptions
): Promise<TranslationResult> {
  if (!text || text.trim().length === 0) {
    return {
      text: '',
      sourceLang: options.sourceLang || 'en',
      targetLang: options.targetLang,
      provider: 'NONE',
      cached: false,
    };
  }

  const sourceLang = options.sourceLang || detectLanguage(text);
  const targetLang = options.targetLang;
  const provider = options.provider || 'AUTO';

  // If source and target are the same, no translation needed
  if (sourceLang === targetLang) {
    return {
      text,
      sourceLang,
      targetLang,
      provider: 'NONE',
      cached: false,
    };
  }

  let translatedText = text;
  let usedProvider = 'NONE';
  let isCached = false;

  // Determine provider strategy
  const providers: Array<{ name: TranslationProvider; fn: () => Promise<string> }> =
    provider === 'AUTO'
      ? [
          {
            name: 'MYMEMORY',
            fn: () => translateWithMyMemory(text, sourceLang, targetLang),
          },
          {
            name: 'DEEPL',
            fn: () => translateWithDeepL(text, sourceLang, targetLang),
          },
        ]
      : provider === 'DEEPL'
        ? [
            {
              name: 'DEEPL',
              fn: () => translateWithDeepL(text, sourceLang, targetLang),
            },
            {
              name: 'MYMEMORY',
              fn: () => translateWithMyMemory(text, sourceLang, targetLang),
            },
          ]
        : [
            {
              name: 'MYMEMORY',
              fn: () => translateWithMyMemory(text, sourceLang, targetLang),
            },
          ];

  // Try each provider in order
  for (const { name, fn } of providers) {
    try {
      translatedText = await fn();
      usedProvider = name;
      break;
    } catch (error) {
      console.warn(`[Translation] ${name} failed, trying next provider...`);
      continue;
    }
  }

  return {
    text: translatedText,
    sourceLang,
    targetLang,
    provider: usedProvider,
    cached: isCached,
  };
}

/**
 * Clear translation cache
 */
export function clearTranslationCache(): void {
  translationCache.clear();
}

/**
 * Get cache stats
 */
export function getTranslationCacheStats(): {
  size: number;
  entries: Array<{ key: string; value: string }>;
} {
  return {
    size: translationCache.size,
    entries: Array.from(translationCache.entries()).map(([key, value]) => ({
      key,
      value,
    })),
  };
}
