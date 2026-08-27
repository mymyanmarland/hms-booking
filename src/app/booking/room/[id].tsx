/**
 * Room Details Screen
 * Shows full details of a selected room type
 */

import { Image } from 'expo-image';
import { Pressable, StyleSheet, View, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { Colors, Spacing, Radii, Shadows, BottomTabInset } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/icon';
import { useBookingContext } from '@/lib/booking-context';

const { width } = Dimensions.get('window');

export default function RoomDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state } = useBookingContext();

  const room = state.availableRooms.find((r) => r.roomTypeId === id);

  if (!room) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.errorContainer}>
          <ThemedText type="default">Room not found</ThemedText>
        </View>
      </SafeAreaView>
    );
  }

  const nightlyRate = parseFloat(room.basePrice).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  });

  const totalPrice = parseFloat(room.totalForStay).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  });

  const handleBookNow = () => {
    router.push('/booking/guest-info');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.imageCarousel}>
          {room.images && room.images.length > 0 ? (
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              style={styles.imageScroll}>
              {room.images.map((image, index) => (
                <Image
                  key={index}
                  source={{ uri: image }}
                  style={styles.roomImage}
                  contentFit="cover"
                  transition={200}
                />
              ))}
            </ScrollView>
          ) : (
            <View style={[styles.roomImage, styles.placeholderImage]}>
              <ThemedText type="default" style={styles.placeholderText}>
                No Images Available
              </ThemedText>
            </View>
          )}
          {room.images && room.images.length > 1 && (
            <View style={styles.imageIndicators}>
              {room.images.map((_, index) => (
                <View key={index} style={styles.indicator} />
              ))}
            </View>
          )}
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <ThemedText type="title" style={styles.roomName}>
              {room.name}
            </ThemedText>
            {room.bedConfig && (
              <ThemedText type="default" style={styles.bedConfig}>
                {room.bedConfig}
              </ThemedText>
            )}
          </View>

          <View style={styles.availabilityBadge}>
            <ThemedText type="small" style={styles.availabilityText}>
              {room.availableRooms} {room.availableRooms === 1 ? 'room' : 'rooms'} left
            </ThemedText>
          </View>

          {room.description && (
            <View style={styles.section}>
              <ThemedText type="default" style={styles.sectionTitle}>
                Description
              </ThemedText>
              <ThemedText type="default" style={styles.description}>
                {room.description}
              </ThemedText>
            </View>
          )}

          <View style={styles.section}>
            <ThemedText type="default" style={styles.sectionTitle}>
              Amenities
            </ThemedText>
            <View style={styles.amenitiesGrid}>
              {room.amenities.map((amenity, index) => (
                <View key={index} style={styles.amenityItem}>
                  <ThemedText type="small" style={styles.amenityText}>
                    {amenity}
                  </ThemedText>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <ThemedText type="default" style={styles.sectionTitle}>
              Capacity
            </ThemedText>
            <ThemedText type="default" style={styles.capacity}>
              Up to {room.maxOccupancy} {room.maxOccupancy === 1 ? 'guest' : 'guests'}
            </ThemedText>
          </View>

          <View style={styles.priceBreakdown}>
            <ThemedText type="default" style={styles.sectionTitle}>
              Price Breakdown
            </ThemedText>
            <View style={styles.priceRow}>
              <ThemedText type="default">
                {nightlyRate} x {room.nights} {room.nights === 1 ? 'night' : 'nights'}
              </ThemedText>
              <ThemedText type="default">{totalPrice}</ThemedText>
            </View>
            <View style={styles.divider} />
            <View style={styles.priceRow}>
              <ThemedText type="default" style={styles.totalLabel}>
                Total
              </ThemedText>
              <ThemedText type="default" style={styles.totalValue}>
                {totalPrice}
              </ThemedText>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerPrice}>
          <ThemedText type="small" style={styles.footerPriceLabel}>
            Total for {room.nights} {room.nights === 1 ? 'night' : 'nights'}
          </ThemedText>
          <ThemedText type="title" style={styles.footerPriceValue}>
            {totalPrice}
          </ThemedText>
        </View>
        <Pressable
          onPress={handleBookNow}
          style={({ pressed }) => [
            styles.bookButton,
            pressed && styles.bookButtonPressed,
          ]}>
          <ThemedText type="default" style={styles.bookButtonText}>
            Book Now
          </ThemedText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageCarousel: {
    height: 280,
    backgroundColor: Colors.light.backgroundElement,
  },
  imageScroll: {
    flex: 1,
  },
  roomImage: {
    width,
    height: 280,
  },
  placeholderImage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: Colors.light.textSecondary,
  },
  imageIndicators: {
    position: 'absolute',
    bottom: Spacing.three,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.one,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  content: {
    padding: Spacing.four,
  },
  header: {
    marginBottom: Spacing.two,
  },
  roomName: {
    fontWeight: '700',
    marginBottom: Spacing.half,
  },
  bedConfig: {
    color: Colors.light.textSecondary,
  },
  availabilityBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#fef3c7',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Radii.sm,
    marginBottom: Spacing.four,
  },
  availabilityText: {
    color: '#92400e',
    fontWeight: '600',
  },
  section: {
    marginBottom: Spacing.four,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: Spacing.two,
  },
  description: {
    color: Colors.light.textSecondary,
    lineHeight: 24,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  amenityItem: {
    backgroundColor: Colors.light.backgroundElement,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Radii.sm,
  },
  amenityText: {
    color: Colors.light.text,
  },
  capacity: {
    color: Colors.light.textSecondary,
  },
  priceBreakdown: {
    backgroundColor: Colors.light.backgroundElement,
    padding: Spacing.three,
    borderRadius: Radii.md,
    marginTop: Spacing.two,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.one,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.backgroundSelected,
    marginVertical: Spacing.one,
  },
  totalLabel: {
    fontWeight: '700',
  },
  totalValue: {
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.four,
    paddingBottom: Spacing.four + BottomTabInset,
    borderTopWidth: 1,
    borderTopColor: Colors.light.backgroundElement,
    backgroundColor: '#ffffff',
  },
  footerPrice: {
    flex: 1,
  },
  footerPriceLabel: {
    color: Colors.light.textSecondary,
  },
  footerPriceValue: {
    fontWeight: '700',
    color: Colors.light.text,
  },
  bookButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: Spacing.six,
    paddingVertical: Spacing.three,
    borderRadius: Radii.sm,
  },
  bookButtonPressed: {
    backgroundColor: '#1d4ed8',
  },
  bookButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});
