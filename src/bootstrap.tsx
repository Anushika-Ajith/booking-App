import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Button, Container, Typography } from "@mui/material";
import BookingList from "./pages/BookingList";
import BookingForm from "./pages/BookingForm";
import { store as devStore } from "./devStore";

const isStandalone = !!document.getElementById("root");

if (isStandalone) {
  const root = ReactDOM.createRoot(document.getElementById("root")!);

  root.render(
    <Provider store={devStore}>
      <BrowserRouter>
        <AppBar position="static">
          <Toolbar>
            {/* App Name on Left */}
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Booking App
            </Typography>

            {/* Buttons on Right */}
            <Button color="inherit" component={Link} to="/list">
              Booking List
            </Button>
            <Button color="inherit" component={Link} to="/form">
              New Booking
            </Button>
          </Toolbar>
        </AppBar>

        <Container sx={{ mt: 3 }}>
          <Routes>
            <Route path="/list" element={<BookingList />} />
            <Route path="/form" element={<BookingForm />} />
          </Routes>
        </Container>
      </BrowserRouter>
    </Provider>
  );
}
