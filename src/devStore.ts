import { configureStore } from "@reduxjs/toolkit";
import bookingReducer, {
  addBooking,
  clearError,
  removeBooking,
} from "./bookingSlice"; // adjust path if you put slice elsewhere
const mockUserReducer = () => ({
  isAuthenticated: true,
  id: 1,
  name: "Dev User",
  email: "dev@example.com",
  role: "user",
});


export const store = configureStore({
  reducer: {
    bookings: bookingReducer,
    user: mockUserReducer, 
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


export { addBooking, clearError, removeBooking };
