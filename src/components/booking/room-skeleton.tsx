/**
 * Room Card Skeleton - Loading state for room list
 */

import { StyleSheet, View } from 'react-native';

import { Colors, Spacing, Radii } from '@/constants/theme';

export function RoomCardSkeleton() {
  return (
    <View style={styles.container}>
      <View style={styles.imageSkeleton} />
      <View style={styles.content}>
        <View style={styles.titleSkeleton} />
        <View style={styles.subtitleSkeleton} />
        <View style={styles.amenitiesSkeleton}>
          <View style={styles.amenitySkeleton} />
          <View style={styles.amenitySkeleton} />
          <View style={styles.amenitySkeleton} />
        </View>
        <View style={styles.footer}>
          <View>
            <View style={styles.priceSkeleton} />
            <View style={styles.priceSubSkeleton} />
          </View>
          <View style={styles.buttonSkeleton} />
        </View>
      </View>
    </View>
  );
}

export function RoomListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <View style={styles.listContainer}>
      {Array.from({ length: count }).map((_, index) => (
        <RoomCardSkeleton key={index} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
    paddingTop: Spacing.two,
  },
  container: {
    backgroundColor: '#ffffff',
    borderRadius: Radii.md,
    marginHorizontal: Spacing.four,
    marginVertical: Spacing.two,
    overflow: 'hidden',
  },
  imageSkeleton: {
    height: 160,
    backgroundColor: Colors.light.backgroundElement,
  },
  content: {
    padding: Spacing.three,
  },
  titleSkeleton: {
    height: 20,
    width: '60%',
    backgroundColor: Colors.light.backgroundElement,
    borderRadius: Radii.sm,
    marginBottom: Spacing.two,
  },
  subtitleSkeleton: {
    height: 14,
    width: '40%',
    backgroundColor: Colors.light.backgroundElement,
    borderRadius: Radii.sm,
    marginBottom: Spacing.two,
  },
  amenitiesSkeleton: {
    flexDirection: 'row',
    gap: Spacing.one,
    marginBottom: Spacing.three,
  },
  amenitySkeleton: {
    height: 24,
    width: 60,
    backgroundColor: Colors.light.backgroundElement,
    borderRadius: Radii.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  priceSkeleton: {
    height: 22,
    width: 80,
    backgroundColor: Colors.light.backgroundElement,
    borderRadius: Radii.sm,
    marginBottom: 4,
  },
  priceSubSkeleton: {
    height: 12,
    width: 60,
    backgroundColor: Colors.light.backgroundElement,
    borderRadius: Radii.sm,
  },
  buttonSkeleton: {
    height: 36,
    width: 80,
    backgroundColor: Colors.light.backgroundElement,
    borderRadius: Radii.sm,
  },
});
