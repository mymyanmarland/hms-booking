import { StyleSheet, Text, type TextStyle } from 'react-native';

export type IconName =
  | 'CheckCircle'
  | 'Check'
  | 'Calendar'
  | 'MapPin'
  | 'Mail'
  | 'Phone'
  | 'Home'
  | 'Search'
  | 'Minus'
  | 'Plus'
  | 'CreditCard'
  | 'Lock'
  | 'ChevronLeft'
  | 'ChevronRight'
  | 'Star'
  | 'Wifi'
  | 'Tv'
  | 'Coffee'
  | 'Bath'
  | 'Bed'
  | 'Users'
  | 'X'
  | 'Menu'
  | 'Wallet'
  | 'Banknote'
  | 'Info';

const ICON_MAP: Record<IconName, string> = {
  CheckCircle: '✓',
  Check: '✓',
  Calendar: '📅',
  MapPin: '📍',
  Mail: '✉',
  Phone: '☎',
  Home: '⌂',
  Search: '⌕',
  Minus: '−',
  Plus: '+',
  CreditCard: '▭',
  Lock: '⚿',
  ChevronLeft: '‹',
  ChevronRight: '›',
  Star: '★',
  Wifi: 'W',
  Tv: 'TV',
  Coffee: '☕',
  Bath: '◯',
  Bed: '◫',
  Users: '◉',
  X: '×',
  Menu: '≡',
  Wallet: '◰',
  Banknote: '$',
  Info: 'ⓘ',
};

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: TextStyle;
}

export function Icon({ name, size = 20, color = '#000', style }: IconProps) {
  return (
    <Text
      allowFontScaling={false}
      style={[
        styles.icon,
        {
          fontSize: size,
          lineHeight: size + 2,
          color,
        },
        style,
      ]}>
      {ICON_MAP[name]}
    </Text>
  );
}

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
    fontWeight: '600',
  },
});
