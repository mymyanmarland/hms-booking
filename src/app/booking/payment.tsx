/**
 * Payment Screen
 * Handles payment processing and booking confirmation
 */

import { useState } from 'react';
import { StyleSheet, View, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Colors, Spacing, BottomTabInset } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { PaymentForm } from '@/components/booking/payment-form';
import { useBookingContext } from '@/lib/booking-context';
import { createBooking } from '@/lib/api-client';
import type { PaymentFormValues } from '@/lib/validations/booking';

export default function PaymentScreen() {
  const router = useRouter();
  const { state, dispatch } = useBookingContext();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (paymentData: PaymentFormValues) => {
    if (!state.selectedRoom || !state.searchParams || !state.guestInfo) {
      Alert.alert('Error', 'Missing booking information. Please start over.');
      return;
    }

    setIsProcessing(true);

    try {
      const result = await createBooking({
        roomTypeId: state.selectedRoom.roomTypeId,
        checkIn: state.searchParams.checkIn,
        checkOut: state.searchParams.checkOut,
        adults: state.searchParams.adults,
        children: state.searchParams.children,
        guestFirstName: state.guestInfo.guestFirstName,
        guestLastName: state.guestInfo.guestLastName,
        guestEmail: state.guestInfo.guestEmail,
        guestPhone: state.guestInfo.guestPhone,
        specialRequests: state.guestInfo.specialRequests,
        paymentMethod: paymentData.method,
      });

      if ('success' in result && result.success) {
        dispatch({
          type: 'SET_PAYMENT_INFO',
          payload: { method: paymentData.method },
        });
        dispatch({
          type: 'SET_BOOKING_RESULT',
          payload: {
            bookingId: result.data.bookingId,
            confirmationCode: result.data.confirmationCode,
          },
        });
        router.replace('/booking/confirmation');
      } else if ('success' in result && !result.success) {
        Alert.alert('Booking Failed', result.error || 'Unable to complete booking. Please try again.');
      } else {
        Alert.alert('Error', 'An unexpected error occurred. Please try again.');
      }
    } catch {
      Alert.alert('Error', 'Unable to connect to the server. Please check your connection.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!state.selectedRoom || !state.searchParams || !state.guestInfo) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <ThemedText type="default">
            Please complete the booking steps first
          </ThemedText>
        </View>
      </SafeAreaView>
    );
  }

  const room = state.selectedRoom;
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
            Booking Summary
          </ThemedText>
          <View style={styles.summaryRow}>
            <ThemedText type="default">{room.name}</ThemedText>
          </View>
          <View style={styles.summaryRow}>
            <ThemedText type="small" style={styles.guestLabel}>
              Guest
            </ThemedText>
            <ThemedText type="default">
              {state.guestInfo.guestFirstName} {state.guestInfo.guestLastName}
            </ThemedText>
          </View>
          <View style={styles.summaryRow}>
            <ThemedText type="small" style={styles.guestLabel}>
              Email
            </ThemedText>
            <ThemedText type="default">{state.guestInfo.guestEmail}</ThemedText>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <ThemedText type="small" style={styles.guestLabel}>
              Payment
            </ThemedText>
            <ThemedText type="default">
              {state.paymentInfo?.method === 'CASH' ? 'Pay at hotel' : 'Card'}
            </ThemedText>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <ThemedText type="default">Subtotal</ThemedText>
            <ThemedText type="default">{totalPrice}</ThemedText>
          </View>
          <View style={styles.summaryRow}>
            <ThemedText type="default">Taxes & Fees</ThemedText>
            <ThemedText type="default">Included</ThemedText>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <ThemedText type="default" style={styles.totalLabel}>
              Total
            </ThemedText>
            <ThemedText type="title" style={styles.totalPrice}>
              {totalPrice}
            </ThemedText>
          </View>
        </View>

        <PaymentForm onSubmit={handleSubmit} isLoading={isProcessing} />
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
    marginBottom: Spacing.three,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.two,
  },
  guestLabel: {
    color: Colors.light.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.backgroundElement,
    marginVertical: Spacing.two,
  },
  totalLabel: {
    fontWeight: '700',
  },
  totalPrice: {
    fontWeight: '700',
    color: '#2563eb',
  },
});
