/**
 * Room Results Screen
 * Displays available rooms based on search criteria
 */

import { useEffect, useState } from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { RoomCard } from '@/components/booking/room-card';
import { RoomListSkeleton } from '@/components/booking/room-skeleton';
import { useBookingContext } from '@/lib/booking-context';
import { searchAvailability, type RoomTypeOption } from '@/lib/api-client';

export default function RoomsScreen() {
  const router = useRouter();
  const { state, dispatch } = useBookingContext();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAvailability = async () => {
      if (!state.searchParams) {
        router.replace('/booking/search');
        return;
      }

      setIsLoading(true);
      setError(null);

      const result = await searchAvailability(state.searchParams);

      setIsLoading(false);

      if ('success' in result && !result.success) {
        setError(result.error || 'Failed to search availability');
        return;
      }

      if ('data' in result && Array.isArray(result.data)) {
        dispatch({ type: 'SET_AVAILABLE_ROOMS', payload: result.data });
      }
    };

    void fetchAvailability();
  }, [state.searchParams, dispatch, router]);

  const handleSelectRoom = (room: RoomTypeOption) => {
    dispatch({ type: 'SELECT_ROOM', payload: room });
    router.push(`/booking/room/${room.roomTypeId}`);
  };

  if (!state.searchParams) {
    return null;
  }

  const { checkIn, checkOut, adults, children } = state.searchParams;
  const nights = Math.ceil(
    (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
  );

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.searchSummary}>
        <View style={styles.dateRow}>
          <View style={styles.dateBox}>
            <ThemedText type="small" style={styles.dateLabel}>
              CHECK-IN
            </ThemedText>
            <ThemedText type="default" style={styles.dateValue}>
              {formatDate(checkIn)}
            </ThemedText>
          </View>
          <View style={styles.nightsBadge}>
            <ThemedText type="small" style={styles.nightsText}>
              {nights} {nights === 1 ? 'night' : 'nights'}
            </ThemedText>
          </View>
          <View style={styles.dateBox}>
            <ThemedText type="small" style={styles.dateLabel}>
              CHECK-OUT
            </ThemedText>
            <ThemedText type="default" style={styles.dateValue}>
              {formatDate(checkOut)}
            </ThemedText>
          </View>
        </View>
        <View style={styles.guestRow}>
          <ThemedText type="small" style={styles.guestText}>
            {adults} {adults === 1 ? 'adult' : 'adults'}
            {children > 0 && `, ${children} ${children === 1 ? 'child' : 'children'}`}
          </ThemedText>
        </View>
      </View>

      {isLoading ? (
        <RoomListSkeleton count={3} />
      ) : error ? (
        <View style={styles.errorContainer}>
          <ThemedText type="default" style={styles.errorText}>
            {error}
          </ThemedText>
        </View>
      ) : state.availableRooms.length === 0 ? (
        <View style={styles.emptyContainer}>
          <ThemedText type="title" style={styles.emptyTitle}>
            No Rooms Available
          </ThemedText>
          <ThemedText type="default" style={styles.emptyText}>
            We don't have any rooms available for your selected dates.
            Please try different dates or contact us directly.
          </ThemedText>
        </View>
      ) : (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          <ThemedText type="small" style={styles.resultCount}>
            {state.availableRooms.length} room{state.availableRooms.length !== 1 ? 's' : ''} available
          </ThemedText>
          {state.availableRooms.map((room) => (
            <RoomCard
              key={room.roomTypeId}
              room={room}
              onPress={() => handleSelectRoom(room)}
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  searchSummary: {
    backgroundColor: '#ffffff',
    padding: Spacing.four,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.backgroundElement,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateBox: {
    flex: 1,
  },
  dateLabel: {
    color: Colors.light.textSecondary,
    fontSize: 10,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  dateValue: {
    fontWeight: '600',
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
  guestRow: {
    marginTop: Spacing.two,
  },
  guestText: {
    color: Colors.light.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: Spacing.two,
  },
  resultCount: {
    color: Colors.light.textSecondary,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.four,
  },
  errorText: {
    color: '#ef4444',
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.four,
  },
  emptyTitle: {
    fontWeight: '700',
    marginBottom: Spacing.two,
  },
  emptyText: {
    color: Colors.light.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
