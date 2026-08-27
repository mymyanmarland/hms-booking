/**
 * Room Card Component
 * Displays a room type option in the results list
 */

import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { Colors, Spacing, Shadows, Radii } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import type { RoomTypeOption } from '@/lib/api-client';

interface RoomCardProps {
  room: RoomTypeOption;
  onPress: () => void;
}

function formatPrice(price: string): string {
  return parseFloat(price).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  });
}

export function RoomCard({ room, onPress }: RoomCardProps) {
  const nightlyRate = (parseFloat(room.basePrice)).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  });

  const totalPrice = parseFloat(room.totalForStay).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  });

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.containerPressed,
      ]}>
      <View style={styles.imageContainer}>
        {room.images && room.images.length > 0 ? (
          <Image
            source={{ uri: room.images[0] }}
            style={styles.image}
            contentFit="cover"
            transition={200}
          />
        ) : (
          <View style={[styles.image, styles.placeholderImage]}>
            <ThemedText type="small" style={styles.placeholderText}>
              No Image
            </ThemedText>
          </View>
        )}
        <View style={styles.availabilityBadge}>
          <ThemedText type="small" style={styles.availabilityText}>
            {room.availableRooms} {room.availableRooms === 1 ? 'room' : 'rooms'} left
          </ThemedText>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText type="default" style={styles.name} numberOfLines={1}>
            {room.name}
          </ThemedText>
          {room.bedConfig && (
            <ThemedText type="small" style={styles.beds}>
              {room.bedConfig}
            </ThemedText>
          )}
        </View>

        <View style={styles.amenities}>
          {room.amenities.slice(0, 3).map((amenity, index) => (
            <View key={index} style={styles.amenityBadge}>
              <ThemedText type="small" style={styles.amenityText}>
                {amenity}
              </ThemedText>
            </View>
          ))}
          {room.amenities.length > 3 && (
            <View style={styles.amenityBadge}>
              <ThemedText type="small" style={styles.amenityText}>
                +{room.amenities.length - 3}
              </ThemedText>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <ThemedText type="small" style={styles.perNight}>
              {nightlyRate}/night
            </ThemedText>
            <ThemedText type="default" style={styles.totalPrice}>
              {totalPrice}
            </ThemedText>
            <ThemedText type="small" style={styles.forStay}>
              for {room.nights} {room.nights === 1 ? 'night' : 'nights'}
            </ThemedText>
          </View>
          <View style={styles.bookButton}>
            <ThemedText type="small" style={styles.bookButtonText}>
              Reserve
            </ThemedText>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: Radii.md,
    marginHorizontal: Spacing.four,
    marginVertical: Spacing.two,
    ...Shadows.card,
    overflow: 'hidden',
  },
  containerPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  imageContainer: {
    height: 160,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    backgroundColor: Colors.light.backgroundElement,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: Colors.light.textSecondary,
  },
  availabilityBadge: {
    position: 'absolute',
    top: Spacing.two,
    right: Spacing.two,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Radii.sm,
  },
  availabilityText: {
    color: '#ffffff',
  },
  content: {
    padding: Spacing.three,
  },
  header: {
    marginBottom: Spacing.two,
  },
  name: {
    fontWeight: '600',
    fontSize: 16,
  },
  beds: {
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  amenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
    marginBottom: Spacing.three,
  },
  amenityBadge: {
    backgroundColor: Colors.light.backgroundElement,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Radii.sm,
  },
  amenityText: {
    color: Colors.light.textSecondary,
    fontSize: 11,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceContainer: {
    flex: 1,
  },
  perNight: {
    color: Colors.light.textSecondary,
  },
  totalPrice: {
    fontWeight: '700',
    fontSize: 18,
    color: Colors.light.text,
  },
  forStay: {
    color: Colors.light.textSecondary,
  },
  bookButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Radii.sm,
  },
  bookButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
