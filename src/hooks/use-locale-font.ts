import { useMemo } from 'react';

import { Fonts, MyanmarFonts } from '@/constants/theme';
import { useLocale } from '@/lib/i18n/I18nProvider';

interface LocaleFontStyle {
  fontFamily: string | undefined;
  isMyanmar: boolean;
}

/**
 * Returns a fontFamily that automatically switches to the Myanmar font when
 * the active locale is `'my'`. Falls back to the platform default when no
 * Myanmar mapping is required. Useful for any `<Text>` (including
 * `<ThemedText>`) that needs to render Myanmar-script labels correctly.
 */
export function useLocaleFont(): LocaleFontStyle {
  const { isMyanmar } = useLocale();
  return useMemo<LocaleFontStyle>(
    () => ({
      fontFamily: isMyanmar ? MyanmarFonts.regular : Fonts?.sans,
      isMyanmar,
    }),
    [isMyanmar]
  );
}

/**
 * Same as `useLocaleFont`, but returns the bold-weight family.
 */
export function useLocaleFontBold(): LocaleFontStyle {
  const { isMyanmar } = useLocale();
  return useMemo<LocaleFontStyle>(
    () => ({
      fontFamily: isMyanmar ? MyanmarFonts.bold : Fonts?.sans,
      isMyanmar,
    }),
    [isMyanmar]
  );
}
