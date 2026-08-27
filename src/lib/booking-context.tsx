/**
 * Booking Context - Global state management for the booking flow
 */

import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { RoomTypeOption } from '@/lib/api-client';
import type { SearchFormValues, GuestInfoFormValues, PaymentFormValues } from '@/lib/validations/booking';

// State types
interface BookingState {
  searchParams: SearchFormValues | null;
  availableRooms: RoomTypeOption[];
  selectedRoom: RoomTypeOption | null;
  guestInfo: GuestInfoFormValues | null;
  paymentInfo: Pick<PaymentFormValues, 'method'> | null;
  bookingResult: { confirmationCode: string; bookingId: string } | null;
  isLoading: boolean;
  error: string | null;
}

type BookingAction =
  | { type: 'SET_SEARCH_PARAMS'; payload: SearchFormValues }
  | { type: 'SET_AVAILABLE_ROOMS'; payload: RoomTypeOption[] }
  | { type: 'SELECT_ROOM'; payload: RoomTypeOption }
  | { type: 'SET_GUEST_INFO'; payload: GuestInfoFormValues }
  | { type: 'SET_PAYMENT_INFO'; payload: Pick<PaymentFormValues, 'method'> }
  | { type: 'SET_BOOKING_RESULT'; payload: { confirmationCode: string; bookingId: string } }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'RESET' };

const initialState: BookingState = {
  searchParams: null,
  availableRooms: [],
  selectedRoom: null,
  guestInfo: null,
  paymentInfo: null,
  bookingResult: null,
  isLoading: false,
  error: null,
};

function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'SET_SEARCH_PARAMS':
      return { ...state, searchParams: action.payload };
    case 'SET_AVAILABLE_ROOMS':
      return { ...state, availableRooms: action.payload };
    case 'SELECT_ROOM':
      return { ...state, selectedRoom: action.payload };
    case 'SET_GUEST_INFO':
      return { ...state, guestInfo: action.payload };
    case 'SET_PAYMENT_INFO':
      return { ...state, paymentInfo: action.payload };
    case 'SET_BOOKING_RESULT':
      return { ...state, bookingResult: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface BookingContextType {
  state: BookingState;
  dispatch: React.Dispatch<BookingAction>;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  return (
    <BookingContext.Provider value={{ state, dispatch }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookingContext() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBookingContext must be used within a BookingProvider');
  }
  return context;
}
