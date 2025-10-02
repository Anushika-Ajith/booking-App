import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const rooms = [
  { id: "room1", people: 3 },
  { id: "room2", people: 6 },
  { id: "room3", people: 10 },
];

export interface Booking {
  id: number;
  room: string;               
  date: string;               
  people: number;
  userId: number | string;    
}

type BookingState = {
  items: Booking[];
  error: string | null;
};

const initialState: BookingState = {
  items: [],
  error: null,
};

const bookingSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {
    addBooking: (state, action: PayloadAction<Booking>) => {
      const { room, date, people, userId } = action.payload;
      const selectedRoom = rooms.find((r) => r.id === room);

      // --- validation ---
      if (userId === undefined || userId === null) {
        state.error = "Booking must include a userId (who is booking).";
        return;
      }

      if (!selectedRoom) {
        state.error = "Please select a valid room.";
        return;
      }

      if (!date || isNaN(Date.parse(date))) {
        state.error = "Please enter a valid date.";
        return;
      }

      if (!Number.isFinite(people) || people <= 0) {
        state.error = "Number of people must be greater than 0.";
        return;
      }

      if (people > selectedRoom.people) {
        state.error = `Room capacity exceeded. Max allowed: ${selectedRoom.people}.`;
        return;
      }
      state.items.push(action.payload);
      state.error = null;
    },

    // Clear any error message
    clearError: (state) => {
      state.error = null;
    },

    removeBooking: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((b) => b.id !== action.payload);
    },
  },
});

export const { addBooking, clearError, removeBooking } = bookingSlice.actions;
export default bookingSlice.reducer;

export const selectBookings = (state: any): Booking[] =>
  state.bookings?.items ?? [];

export const selectBookingError = (state: any): string | null =>
  state.bookings?.error ?? null;