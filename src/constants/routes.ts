
export const ROUTES = {
    home: "/",

    // Public pages
    explore: "/explore",
    hotels: "/hotels",
    resorts: "/resorts",
    villas: "/villas",
    holidayHomes: "/holiday-homes",
    search: "/search",
    offers: "/offers",
    experiences: "/experiences",
    about: "/about",
    contact: "/contact",
    faq: "/faq",
    wishlist: "/wishlist",

    // Authentication
    login: "/login",
    signup: "/signup",
    forgotPassword: "/forgot-password",
    resetPassword: "/reset-password",

    // Booking
    booking: "/booking",

    // Customer dashboard
    dashboard: "/dashboard",
    myBookings: "/dashboard/bookings",
    profile: "/dashboard/profile",
    settings: "/dashboard/settings",
    notifications: "/dashboard/notifications",

    // Admin
    adminLogin: "/admin/login",
    adminDashboard: "/admin/dashboard",
    adminProperties: "/admin/properties",
    adminBookings: "/admin/bookings",
    adminCustomers: "/admin/customers",
    adminSettings: "/admin/settings",
} as const;
