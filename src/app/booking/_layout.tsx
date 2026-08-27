/**
 * Booking Layout - Stack navigator for the booking flow
 */

import { Stack } from 'expo-router';
import { BookingProvider } from '@/lib/booking-context';

export default function BookingLayout() {
  return (
    <BookingProvider>
      <Stack
        screenOptions={{
          headerShown: true,
          headerBackTitle: 'Back',
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: '#ffffff',
          },
          headerTintColor: '#000000',
        }}>
        <Stack.Screen
          name="search"
          options={{
            title: 'Find Rooms',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="rooms"
          options={{
            title: 'Available Rooms',
          }}
        />
        <Stack.Screen
          name="room/[id]"
          options={{
            title: 'Room Details',
          }}
        />
        <Stack.Screen
          name="guest-info"
          options={{
            title: 'Guest Information',
          }}
        />
        <Stack.Screen
          name="payment"
          options={{
            title: 'Payment',
          }}
        />
        <Stack.Screen
          name="confirmation"
          options={{
            title: 'Booking Confirmed',
            headerShown: false,
          }}
        />
      </Stack>
    </BookingProvider>
  );
}
