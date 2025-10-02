# 🏨 Booking App

A modular booking system built with **React, Redux Toolkit, Module Federation**, and **Material-UI (MUI)**.

This app demonstrates a **micro-frontend (MFE)** approach where the **Host** manages authentication, user state, and plugin orchestration, while the **Booking module** is loaded remotely and integrated seamlessly.

---

⚙️ Setup & Installation
-----------------------

### 1\. Clone the repository & switch to the host-app branch

* git clone https://github.com/Anushika-Ajith/booking-App.git
* cd booking-app
* git checkout booking-app

## 📐 Architecture Decisions

### 1. Micro-Frontend with Module Federation

* The app is structured around **Module Federation (Webpack 5)**.
* The **Host** loads remote applications dynamically at runtime (`loadRemote` + `dynamicImport` utilities).
* Each remote (e.g., Booking App) exposes its own components, reducers, and metadata (`pluginMeta`).

**Reasoning:**
* Enables independent deployment of modules (auth, booking, user management).
* Teams can develop & deploy features without blocking each other.
* The host remains lightweight and orchestrates remotes.

### 2. State Management (Redux Toolkit)

* Global state (user, plugins, bookings) is stored in **Redux Toolkit** slices.
* Example slices:
  * `userSlice` (host): manages `currentUser` and authentication state.
  * `bookingSlice` (remote): manages bookings, errors, and success flags.
  * `pluginSlice` (host): registers metadata about remote plugins dynamically.

**Reasoning:**
* Centralized state simplifies cross-module communication.
* Booking logic is colocated with the booking MFE, while user state remains in host (avoiding duplication).

### 3. Error & Success Handling

* Snackbars (`MUI Snackbar + Alert`) are used globally to show errors and success messages.
* Local validation (e.g., room availability) is checked before dispatching Redux actions.

**Reasoning:**
* Provides consistent UX across modules.
* Prevents invalid dispatches that would otherwise cause data inconsistency.

### 4. Communication Between Host & Remote

* The host exposes `userSlice` so the Booking App can select the current user (`selectCurrentUser`).
* The Booking App attaches the logged-in `userId` to each booking.
* Bookings are stored in the booking slice (`bookings.items`) and validated client-side.

**Reasoning:**
* Keeps **user identity centralized** (avoids multiple sources of truth).
* Booking module doesn't need to know *how* authentication works, just who the current user is.

### 5. Routing

* Host uses `react-router-dom` for global routing.
* Plugin routes are merged dynamically from `pluginMeta`.
* Protected routes (like `/bookingForm`) check `role` from `userSlice`.

**Reasoning:**
* Keeps routing **declarative and centralized**.
* Plugins can define their own routes, but access control remains in the host.

## 🔄 Communication Design

### 1. Host ↔ Remote Contracts

**Host provides:**
* `userSlice` (to check logged-in user & role).
* `pluginSlice` (to register available plugins).

**Remote (Booking App) provides:**
* `bookingReducer` (to manage booking state).
* Components like `BookingForm` and `BookingList`.

**Flow Example:**

1. User logs in → host updates `userSlice.currentUser`.
2. Booking form (`BookingForm`) reads `currentUser` via `selectCurrentUser`.
3. On submit → dispatch `addBooking({ room, date, people, userId })`.
4. Booking slice validates → updates `bookings.items`.
5. `BookingList` re-renders with the updated state.

### 2. Validation & Error Handling

**Client-side validation:**
* Prevents double booking of the same room on the same date.
* Prevents a user from booking multiple rooms on the same date.

If validation fails → shows **Snackbar error** instead of dispatching.

### 3. Plugin Lifecycle

1. Host reads `remotes.config.json`.
2. Dynamically loads remote bundles (`remoteEntry.js`).
3. Imports `pluginMeta` and registers routes in `pluginSlice`.
4. When user navigates → `RemoteRouteWrapper` mounts remote component + reducer.

---

## 🖼️ UI Overview

### BookingForm

* Dropdown to select room.
* Date picker for booking date.
* Number of people input.
* Live preview of selected room (with image & features).

### BookingList

* Displays all bookings with room name, date, and people count.
* Shows fallback message if no bookings.

---

## 🛠️ Tech Stack

* **React 18** (UI library)
* **Redux Toolkit** (state management)
* **React Router v6** (routing)
* **Material-UI (MUI v5/v7)** (UI components)
* **Webpack 5 Module Federation** (MFE integration)