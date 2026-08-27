/**
 * Booking Confirmation Screen
 * Shows successful booking details after payment
 */

import { StyleSheet, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Colors, Spacing, Radii, BottomTabInset } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/icon';
import { useBookingContext } from '@/lib/booking-context';

export default function ConfirmationScreen() {
  const router = useRouter();
  const { state, dispatch } = useBookingContext();

  if (!state.bookingResult || !state.selectedRoom || !state.searchParams || !state.guestInfo) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <ThemedText type="default">
            Booking information not found
          </ThemedText>
        </View>
      </SafeAreaView>
    );
  }

  const { confirmationCode } = state.bookingResult;
  const room = state.selectedRoom;
  const { checkIn, checkOut, adults, children } = state.searchParams;
  const guest = state.guestInfo;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const totalPrice = parseFloat(room.totalForStay).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  });

  const handleDone = () => {
    dispatch({ type: 'RESET' });
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.content}>
        <View style={styles.successHeader}>
          <Icon name="CheckCircle" size={64} color="#22c55e" />
          <ThemedText type="title" style={styles.successTitle}>
            Booking Confirmed!
          </ThemedText>
          <ThemedText type="default" style={styles.successSubtitle}>
            Your reservation has been successfully completed
          </ThemedText>
        </View>

        <View style={styles.confirmationCard}>
          <View style={styles.confirmationHeader}>
            <ThemedText type="small" style={styles.confirmationLabel}>
              Confirmation Code
            </ThemedText>
            <ThemedText type="title" style={styles.confirmationCode}>
              {confirmationCode}
            </ThemedText>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailsSection}>
            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="Home" size={20} color={Colors.light.text} />
              </View>
              <View style={styles.detailContent}>
                <ThemedText type="small" style={styles.detailLabel}>
                  Room
                </ThemedText>
                <ThemedText type="default" style={styles.detailValue}>
                  {room.name}
                </ThemedText>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="Calendar" size={20} color={Colors.light.text} />
              </View>
              <View style={styles.detailContent}>
                <ThemedText type="small" style={styles.detailLabel}>
                  Check-in
                </ThemedText>
                <ThemedText type="default" style={styles.detailValue}>
                  {formatDate(checkIn)}
                </ThemedText>
                <ThemedText type="small" style={styles.checkInNote}>
                  After 2:00 PM
                </ThemedText>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="Calendar" size={20} color={Colors.light.text} />
              </View>
              <View style={styles.detailContent}>
                <ThemedText type="small" style={styles.detailLabel}>
                  Check-out
                </ThemedText>
                <ThemedText type="default" style={styles.detailValue}>
                  {formatDate(checkOut)}
                </ThemedText>
                <ThemedText type="small" style={styles.checkInNote}>
                  Before 11:00 AM
                </ThemedText>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Icon name="MapPin" size={20} color={Colors.light.text} />
              </View>
              <View style={styles.detailContent}>
                <ThemedText type="small" style={styles.detailLabel}>
                  Guests
                </ThemedText>
                <ThemedText type="default" style={styles.detailValue}>
                  {adults} {adults === 1 ? 'adult' : 'adults'}
                  {children > 0 && `, ${children} ${children === 1 ? 'child' : 'children'}`}
                </ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.guestSection}>
            <ThemedText type="small" style={styles.guestSectionTitle}>
              Guest Information
            </ThemedText>
            <ThemedText type="default" style={styles.guestName}>
              {guest.guestFirstName} {guest.guestLastName}
            </ThemedText>
            <View style={styles.guestContact}>
              <View style={styles.contactRow}>
                  <Icon name="Mail" size={14} color={Colors.light.textSecondary} />
                <ThemedText type="small" style={styles.contactText}>
                  {guest.guestEmail}
                </ThemedText>
              </View>
              {guest.guestPhone && (
                <View style={styles.contactRow}>
                  <Icon name="Phone" size={14} color={Colors.light.textSecondary} />
                  <ThemedText type="small" style={styles.contactText}>
                    {guest.guestPhone}
                  </ThemedText>
                </View>
              )}
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.guestSection}>
            <ThemedText type="small" style={styles.guestSectionTitle}>
              Payment Method
            </ThemedText>
            <ThemedText type="default" style={styles.guestName}>
              {state.paymentInfo?.method === 'CASH' ? 'Cash (pay at hotel)' : 'Card'}
            </ThemedText>
          </View>

          <View style={styles.divider} />

          <View style={styles.totalSection}>
            <ThemedText type="default">Total Paid</ThemedText>
            <ThemedText type="title" style={styles.totalValue}>
              {state.paymentInfo?.method === 'CASH' ? `${totalPrice} (due at check-in)` : totalPrice}
            </ThemedText>
          </View>
        </View>

        <View style={styles.emailNote}>
          <ThemedText type="small" style={styles.emailNoteText}>
            A confirmation email has been sent to {guest.guestEmail}
          </ThemedText>
        </View>
      </View>

      <View style={styles.footer}>
        <Pressable
          onPress={handleDone}
          style={({ pressed }) => [
            styles.doneButton,
            pressed && styles.doneButtonPressed,
          ]}>
          <ThemedText type="default" style={styles.doneButtonText}>
            Done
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
  content: {
    flex: 1,
    padding: Spacing.four,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.four,
  },
  successTitle: {
    fontWeight: '700',
    marginTop: Spacing.three,
  },
  successSubtitle: {
    color: Colors.light.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.one,
  },
  confirmationCard: {
    backgroundColor: '#ffffff',
    borderRadius: Radii.lg,
    padding: Spacing.four,
  },
  confirmationHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.two,
  },
  confirmationLabel: {
    color: Colors.light.textSecondary,
    marginBottom: Spacing.half,
  },
  confirmationCode: {
    fontWeight: '700',
    color: '#2563eb',
    letterSpacing: 2,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.backgroundElement,
    marginVertical: Spacing.three,
  },
  detailsSection: {
    gap: Spacing.three,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.light.backgroundElement,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.three,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  detailValue: {
    fontWeight: '500',
  },
  checkInNote: {
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  guestSection: {
    paddingVertical: Spacing.two,
  },
  guestSectionTitle: {
    color: Colors.light.textSecondary,
    marginBottom: Spacing.one,
  },
  guestName: {
    fontWeight: '600',
  },
  guestContact: {
    marginTop: Spacing.two,
    gap: Spacing.one,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  contactText: {
    color: Colors.light.textSecondary,
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.two,
  },
  totalValue: {
    fontWeight: '700',
    color: '#22c55e',
  },
  emailNote: {
    alignItems: 'center',
    marginTop: Spacing.four,
  },
  emailNoteText: {
    color: Colors.light.textSecondary,
    textAlign: 'center',
  },
  footer: {
    padding: Spacing.four,
    paddingBottom: Spacing.four + BottomTabInset,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: Colors.light.backgroundElement,
  },
  doneButton: {
    backgroundColor: '#2563eb',
    paddingVertical: Spacing.four,
    borderRadius: Radii.sm,
    alignItems: 'center',
  },
  doneButtonPressed: {
    backgroundColor: '#1d4ed8',
  },
  doneButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});
