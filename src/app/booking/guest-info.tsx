/**
 * Guest Information Screen
 * Collects guest details before payment
 */

import { StyleSheet, View, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Colors, Spacing, BottomTabInset } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { BookingForm } from '@/components/booking/booking-form';
import { useBookingContext } from '@/lib/booking-context';
import type { GuestInfoFormValues } from '@/lib/validations/booking';

export default function GuestInfoScreen() {
  const router = useRouter();
  const { state, dispatch } = useBookingContext();

  const handleSubmit = (data: GuestInfoFormValues) => {
    dispatch({ type: 'SET_GUEST_INFO', payload: data });
    router.push('/booking/payment');
  };

  if (!state.selectedRoom || !state.searchParams) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <ThemedText type="default">
            Please select a room first
          </ThemedText>
        </View>
      </SafeAreaView>
    );
  }

  const { checkIn, checkOut, adults, children } = state.searchParams;
  const room = state.selectedRoom;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const totalPrice = parseFloat(room.totalForStay).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  });

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.orderSummary}>
          <ThemedText type="small" style={styles.summaryTitle}>
            Order Summary
          </ThemedText>
          <View style={styles.summaryRow}>
            <ThemedText type="default" style={styles.roomName}>
              {room.name}
            </ThemedText>
          </View>
          <View style={styles.summaryRow}>
            <View>
              <ThemedText type="small" style={styles.dateLabel}>
                CHECK-IN
              </ThemedText>
              <ThemedText type="default">{formatDate(checkIn)}</ThemedText>
            </View>
            <View style={styles.nightsBadge}>
              <ThemedText type="small" style={styles.nightsText}>
                {room.nights} {room.nights === 1 ? 'night' : 'nights'}
              </ThemedText>
            </View>
            <View>
              <ThemedText type="small" style={styles.dateLabel}>
                CHECK-OUT
              </ThemedText>
              <ThemedText type="default">{formatDate(checkOut)}</ThemedText>
            </View>
          </View>
          <View style={styles.summaryRow}>
            <ThemedText type="small" style={styles.guestText}>
              {adults} {adults === 1 ? 'adult' : 'adults'}
              {children > 0 && `, ${children} ${children === 1 ? 'child' : 'children'}`}
            </ThemedText>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <ThemedText type="default">Total</ThemedText>
            <ThemedText type="default" style={styles.totalPrice}>
              {totalPrice}
            </ThemedText>
          </View>
        </View>

        <BookingForm onSubmit={handleSubmit} />
      </ScrollView>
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
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderSummary: {
    backgroundColor: '#ffffff',
    padding: Spacing.four,
    marginBottom: Spacing.three,
  },
  summaryTitle: {
    color: Colors.light.textSecondary,
    marginBottom: Spacing.two,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.two,
  },
  roomName: {
    fontWeight: '600',
  },
  dateLabel: {
    color: Colors.light.textSecondary,
    fontSize: 10,
    marginBottom: 2,
  },
  nightsBadge: {
    backgroundColor: '#2563eb',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: 12,
  },
  nightsText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '600',
  },
  guestText: {
    color: Colors.light.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.backgroundElement,
    marginVertical: Spacing.two,
  },
  totalPrice: {
    fontWeight: '700',
  },
});
