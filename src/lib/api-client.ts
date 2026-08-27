/**
 * API Client for hms-api backend
 * Handles all HTTP requests to the hotel booking API
 */

import { authClient, API_BASE_URL } from '@/lib/auth/client';

export interface RoomTypeOption {
  roomTypeId: string;
  name: string;
  description: string | null;
  bedConfig: string | null;
  basePrice: string;
  maxOccupancy: number;
  amenities: string[];
  images: string[];
  availableRooms: number;
  nights: number;
  suggestedRoomId: string | null;
  suggestedRoomNumber: string | null;
  totalForStay: string;
}

export interface AvailabilityResult {
  data: RoomTypeOption[];
  range: {
    checkIn: string;
    checkOut: string;
    nights: number;
  };
}

export interface SearchParams {
  checkIn: string;
  checkOut: string;
  adults: number;
  children?: number;
}

export interface GuestInfo {
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone?: string;
  specialRequests?: string;
}

export interface BookingRequest {
  roomTypeId: string;
  roomId?: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone?: string;
  specialRequests?: string;
  paymentMethod?: 'CARD' | 'CASH';
}

export interface BookingResult {
  bookingId: string;
  confirmationCode: string;
}

export interface ApiError {
  success: false;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

/**
 * Search for room availability
 */
export async function searchAvailability(params: SearchParams): Promise<AvailabilityResult | ApiError> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/public/availability`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Mobile-Client': 'hms-mobile',
      },
      body: JSON.stringify(params),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || 'Failed to search availability',
        fieldErrors: data.fieldErrors,
      };
    }

    return data;
  } catch (error) {
    console.error('Search availability error:', error);
    return {
      success: false,
      error: 'Network error. Please check your connection.',
    };
  }
}

/**
 * Create a direct booking
 */
export async function createBooking(request: BookingRequest): Promise<{ success: true; data: BookingResult } | ApiError> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/public/booking`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Mobile-Client': 'hms-mobile',
      },
      body: JSON.stringify(request),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || 'Failed to create booking',
        fieldErrors: data.fieldErrors,
      };
    }

    return {
      success: true,
      data: data.data,
    };
  } catch (error) {
    console.error('Create booking error:', error);
    return {
      success: false,
      error: 'Network error. Please check your connection.',
    };
  }
}

/**
 * Get booking details by confirmation code
 */
export async function getBookingDetails(confirmationCode: string): Promise<unknown> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/public/booking/${confirmationCode}`);
    return await response.json();
  } catch (error) {
    console.error('Get booking details error:', error);
    return { success: false, error: 'Failed to fetch booking details' };
  }
}
