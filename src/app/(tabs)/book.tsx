/**
 * Booking Tab - Quick access to booking flow
 */

import { useRouter } from 'expo-router';
import { StyleSheet, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing, Radii, Shadows } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/icon';

export default function BookTab() {
  const router = useRouter();

  const handleSearchRooms = () => {
    router.push('/booking/search');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Book Your Stay
          </ThemedText>
          <ThemedText type="default" style={styles.subtitle}>
            Direct booking means the best rates and no commissions
          </ThemedText>
        </View>

        <Pressable
          onPress={handleSearchRooms}
          style={({ pressed }) => [
            styles.bookCard,
            pressed && styles.bookCardPressed,
          ]}>
          <View style={styles.bookIcon}>
            <Icon name="Search" size={32} color="#2563eb" />
          </View>
          <View style={styles.bookContent}>
            <ThemedText type="default" style={styles.bookTitle}>
              Search Rooms
            </ThemedText>
            <ThemedText type="small" style={styles.bookDescription}>
              Check availability and find your perfect room
            </ThemedText>
          </View>
          <View style={styles.arrowIcon}>
            <ThemedText type="default" style={styles.arrow}>
              {'>'}
            </ThemedText>
          </View>
        </Pressable>

        <View style={styles.benefitsSection}>
          <ThemedText type="small" style={styles.benefitsTitle}>
            Why book direct?
          </ThemedText>
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <ThemedText type="default">$</ThemedText>
              </View>
              <View style={styles.benefitContent}>
                <ThemedText type="default" style={styles.benefitTitle}>
                  Best Rates
                </ThemedText>
                <ThemedText type="small" style={styles.benefitDescription}>
                  Exclusive deals you won't find elsewhere
                </ThemedText>
              </View>
            </View>

            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <ThemedText type="default">*</ThemedText>
              </View>
              <View style={styles.benefitContent}>
                <ThemedText type="default" style={styles.benefitTitle}>
                  Free Cancellation
                </ThemedText>
                <ThemedText type="small" style={styles.benefitDescription}>
                  Cancel up to 24 hours before check-in
                </ThemedText>
              </View>
            </View>

            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <ThemedText type="default">!</ThemedText>
              </View>
              <View style={styles.benefitContent}>
                <ThemedText type="default" style={styles.benefitTitle}>
                  No Hidden Fees
                </ThemedText>
                <ThemedText type="small" style={styles.benefitDescription}>
                  Transparent pricing, always
                </ThemedText>
              </View>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    padding: Spacing.four,
  },
  header: {
    marginBottom: Spacing.five,
    marginTop: Spacing.four,
  },
  title: {
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  subtitle: {
    color: Colors.light.textSecondary,
  },
  bookCard: {
    backgroundColor: '#ffffff',
    borderRadius: Radii.lg,
    padding: Spacing.four,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.card,
    marginBottom: Spacing.five,
  },
  bookCardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  bookIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.three,
  },
  bookContent: {
    flex: 1,
  },
  bookTitle: {
    fontWeight: '600',
    fontSize: 16,
  },
  bookDescription: {
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  arrowIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    color: '#ffffff',
    fontWeight: '700',
  },
  benefitsSection: {
    marginTop: Spacing.two,
  },
  benefitsTitle: {
    color: Colors.light.textSecondary,
    marginBottom: Spacing.three,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  benefitsList: {
    gap: Spacing.three,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#ffffff',
    padding: Spacing.three,
    borderRadius: Radii.md,
  },
  benefitIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.light.backgroundElement,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.three,
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    fontWeight: '600',
  },
  benefitDescription: {
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
});
