/**
 * Booking Search Screen
 * Date picker and guest counter for searching available rooms
 */

import { useState } from 'react';
import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Colors, Spacing, Radii, BottomTabInset } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { DateRangePicker } from '@/components/booking/date-range-picker';
import { GuestCounter } from '@/components/booking/guest-counter';
import { useBookingContext } from '@/lib/booking-context';
import type { SearchFormValues } from '@/lib/validations/booking';

function getDefaultCheckIn(): Date {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date;
}

function getDefaultCheckOut(checkIn: Date): Date {
  const date = new Date(checkIn);
  date.setDate(date.getDate() + 1);
  return date;
}

export default function SearchScreen() {
  const router = useRouter();
  const { dispatch } = useBookingContext();

  const [checkIn, setCheckIn] = useState(getDefaultCheckIn());
  const [checkOut, setCheckOut] = useState(getDefaultCheckOut(checkIn));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const handleCheckInChange = (date: Date) => {
    setCheckIn(date);
    if (date >= checkOut) {
      setCheckOut(getDefaultCheckOut(date));
    }
  };

  const handleSearch = () => {
    const searchParams: SearchFormValues = {
      checkIn: checkIn.toISOString().split('T')[0],
      checkOut: checkOut.toISOString().split('T')[0],
      adults,
      children,
    };

    dispatch({ type: 'SET_SEARCH_PARAMS', payload: searchParams });
    router.push('/booking/rooms');
  };

  const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.heroSection}>
          <ThemedText type="title" style={styles.title}>
            Find Your Perfect Stay
          </ThemedText>
          <ThemedText type="default" style={styles.subtitle}>
            Book directly with us for the best rates
          </ThemedText>
        </View>

        <View style={styles.card}>
          <DateRangePicker
            checkIn={checkIn}
            checkOut={checkOut}
            onCheckInChange={handleCheckInChange}
            onCheckOutChange={setCheckOut}
          />

          <View style={styles.divider} />

          <GuestCounter
            adults={adults}
            children={children}
            onAdultsChange={setAdults}
            onChildrenChange={setChildren}
          />
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <ThemedText type="default" style={styles.infoEmoji}>
                ✓
              </ThemedText>
            </View>
            <View style={styles.infoContent}>
              <ThemedText type="default" style={styles.infoTitle}>
                Best Rate Guarantee
              </ThemedText>
              <ThemedText type="small" style={styles.infoDescription}>
                Book directly for exclusive deals
              </ThemedText>
            </View>
          </View>

          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <ThemedText type="default" style={styles.infoEmoji}>
                🔒
              </ThemedText>
            </View>
            <View style={styles.infoContent}>
              <ThemedText type="default" style={styles.infoTitle}>
                Free Cancellation
              </ThemedText>
              <ThemedText type="small" style={styles.infoDescription}>
                Cancel up to 24 hours before check-in
              </ThemedText>
            </View>
          </View>

          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <ThemedText type="default" style={styles.infoEmoji}>
                💯
              </ThemedText>
            </View>
            <View style={styles.infoContent}>
              <ThemedText type="default" style={styles.infoTitle}>
                No Hidden Fees
              </ThemedText>
              <ThemedText type="small" style={styles.infoDescription}>
                What you see is what you pay
              </ThemedText>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleSearch}
          style={({ pressed }) => [
            styles.searchButton,
            pressed && styles.searchButtonPressed,
          ]}>
          <ThemedText type="default" style={styles.searchButtonText}>
            Search Rooms
          </ThemedText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: Spacing.four,
  },
  heroSection: {
    padding: Spacing.four,
    paddingTop: Spacing.six,
  },
  title: {
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  subtitle: {
    color: Colors.light.textSecondary,
  },
  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: Spacing.four,
    borderRadius: Radii.lg,
    overflow: 'hidden',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.backgroundElement,
    marginHorizontal: Spacing.four,
  },
  infoSection: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: Spacing.three,
    borderRadius: Radii.md,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.backgroundElement,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.three,
  },
  infoEmoji: {
    fontSize: 18,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontWeight: '600',
  },
  infoDescription: {
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  footer: {
    padding: Spacing.four,
    paddingBottom: Spacing.four + BottomTabInset,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: Colors.light.backgroundElement,
  },
  searchButton: {
    backgroundColor: '#2563eb',
    paddingVertical: Spacing.four,
    borderRadius: Radii.sm,
    alignItems: 'center',
  },
  searchButtonPressed: {
    backgroundColor: '#1d4ed8',
  },
  searchButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});
