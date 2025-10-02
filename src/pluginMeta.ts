export const pluginMeta = {
  name: "Booking",
  routes: [
    {
      path: "/bookingList",
      component: "./BookingList",
      permissions: ["user", "admin"], 
      navLabel: "Booking List",
    },
    {
      path: "/bookingForm",
      component: "./BookingForm",
      permissions: ["user", "admin"], 
      navLabel: "Book Facility",
    },
  ],
};

export default pluginMeta;
