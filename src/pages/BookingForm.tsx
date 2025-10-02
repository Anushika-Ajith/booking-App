import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../devStore";
import { addBooking, clearError } from "../bookingSlice";
import roomA from "../../public/assets/roomA.jpg"
import roomB from "../../public/assets/roomB.jpg"
import roomC from "../../public/assets/roomC.jpg"

import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  MenuItem,
  Box,
  Snackbar,
  Alert,
} from "@mui/material";
import { selectCurrentUserBridge } from "../userBridge"; 
// --- Rooms list ---
const rooms = [
  {
    id: "room1",
    name: "Room 1",
    people: 3,
    features: ["Board", "Camera", "Projector", "TV"],
    image: roomA,
  },
  {
    id: "room2",
    name: "Room 2",
    people: 6,
    features: ["Board", "Projector"],
    image: roomB,
  },
  {
    id: "room3",
    name: "Room 3",
    people: 10,
    features: ["Board", "Camera", "Projector", "TV"],
    image: roomC,
  },
];

const BookingForm: React.FC = () => {
  const dispatch = useDispatch();
    const currentUser = useSelector(selectCurrentUserBridge);

  const { error, items } = useSelector((state: RootState) => state.bookings);
  const [room, setRoom] = useState("");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("");
  const [success, setSuccess] = useState(false);

  const selectedRoom = rooms.find((r) => r.id === room);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser?.id) {
      alert("You must be logged in to book a room.");
      return;
    }
   

   const hasUserBooked = items.some(
    (b) => b.userId === currentUser.id && b.date === date
  );

  if (hasUserBooked) {
    alert("You have already booked a room on this date.");
    return;
  }


    dispatch(
      addBooking({
        id: Date.now(),
        room,
        date,
        people: Number(people),
        userId: currentUser.id, 
      })
    );
  };

  useEffect(() => {
    if (items.length > 0 && !error) {
      setRoom("");
      setDate("");
      setPeople("");
      setSuccess(true);
    }
  }, [items, error]);

  const handleErrorClose = () => {
    dispatch(clearError());
  };

  const handleSuccessClose = () => {
    setSuccess(false);
  };

  return (
    <Card sx={{ maxWidth: 900, margin: "24px auto", p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Booking
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 3,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* Left side form */}
          <Box sx={{ flex: 1 }}>
            <form onSubmit={handleSubmit}>
              <Stack spacing={2}>
                {/* Room dropdown */}
                <TextField
                  select
                  label="Room"
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  fullWidth
                >
                  {rooms.map((r) => (
                    <MenuItem key={r.id} value={r.id}>
                      {r.name} ({r.people} people)
                    </MenuItem>
                  ))}
                </TextField>

                {/* Date */}
                <TextField
                  label="Date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />

                {/* Number of people */}
                <TextField
                  label="Number of people"
                  type="number"
                  value={people}
                  onChange={(e) => setPeople(e.target.value)}
                  fullWidth
                />

                <Button type="submit" variant="contained" fullWidth>
                  Book Room
                </Button>
              </Stack>
            </form>
          </Box>


          {/* Right side preview */}
          <Box sx={{ flex: 1 }}>
            {selectedRoom ? (
              <Box>
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  style={{
                    width: "100%",
                    borderRadius: 8,
                    marginBottom: 12,
                  }}
                />
                <Typography variant="h6">{selectedRoom.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {selectedRoom.people} people
                </Typography>
                <ul style={{ marginTop: 8 }}>
                  {selectedRoom.features.map((f) => (
                    <li key={f}>
                      <Typography variant="body2">{f}</Typography>
                    </li>
                  ))}
                </ul>
              </Box>
            ) : (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 4, textAlign: "center" }}
              >
                Select a room to preview
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>

      {/* Error Snackbar */}
      <Snackbar
        open={!!error}
        autoHideDuration={3000}
        onClose={handleErrorClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="error" sx={{ width: "100%" }}>
          {error}
        </Alert>
      </Snackbar>

      {/* Success Snackbar */}
      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={handleSuccessClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Booking added successfully!
        </Alert>
      </Snackbar>
    </Card>
  );
};

export default BookingForm;
