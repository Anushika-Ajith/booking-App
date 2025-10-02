import React from "react";
import { useSelector } from "react-redux";
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  Divider,
  Box,
  Button,
} from "@mui/material";
import { RootState } from "../devStore";
import { selectBookings } from "../bookingSlice";

const rooms = [
  { id: "room1", name: "Room 1" },
  { id: "room2", name: "Room 2" },
  { id: "room3", name: "Room 3" },
];

const BookingList: React.FC = () => {
  const items = useSelector((state: RootState | any) => selectBookings(state));
  return (
    <Card sx={{ maxWidth: 600, margin: "24px auto", p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Booking List
        </Typography>

        {items.length === 0 ? (
          <Box textAlign="center" mt={3}>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        No bookings yet.
      </Typography>
     
    </Box>

        ) : (
          <List>
            {items.map((b, index) => {
              const room = rooms.find((r) => r.id === b.room);
              const roomName = room ? room.name : b.room;
              const formattedDate = new Date(b.date).toLocaleDateString("en-GB");

              return (
                <React.Fragment key={b.id}>
                  <ListItem>
                    <Box display="flex" flexDirection="column">
                      <Typography variant="subtitle1" fontWeight="bold">
                        {roomName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Date: {formattedDate}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        People: {b.people}
                      </Typography>
                    </Box>
                  </ListItem>
                  {index < items.length - 1 && <Divider />}
                </React.Fragment>
              );
            })}
          </List>
        )}
      </CardContent>
    </Card>
  );
};

export default BookingList;
