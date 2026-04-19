// import React from 'react';
// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// // Pages
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Labs from "./pages/Labs";
// import MyBookings from "./pages/MyBookings";
// import AllBookings from "./pages/AllBookings";
// import Analytics from "./pages/Analytics";
// import UserManagement from "./pages/UserManagement";
// import LabManagement from "./pages/LabManagement";
// import Settings from "./pages/Settings";
// import Profile from "./pages/Profile";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// // Protected Route Component
// const ProtectedRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({
//   children,
//   adminOnly = false
// }) => {
//   const { isAuthenticated, user } = useAuth();
//   if (!isAuthenticated) return <Navigate to="/" replace />;
//   if (adminOnly && user?.role !== 'admin') return <Navigate to="/dashboard" replace />;
//   return <>{children}</>;
// };

// // Public Route - redirects to dashboard if already logged in
// const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const { isAuthenticated } = useAuth();
//   if (isAuthenticated) return <Navigate to="/dashboard" replace />;
//   return <>{children}</>;
// };

// const AppRoutes = () => {
//   return (
//     <Routes>
//       {/* Public */}
//       <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />

//       {/* Protected - All Users */}
//       <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
//       <Route path="/labs" element={<ProtectedRoute><Labs /></ProtectedRoute>} />
//       <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
//       <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

//       {/* Admin Only */}
//       <Route path="/all-bookings" element={<ProtectedRoute adminOnly><AllBookings /></ProtectedRoute>} />
//       <Route path="/analytics" element={<ProtectedRoute adminOnly><Analytics /></ProtectedRoute>} />
//       <Route path="/users" element={<ProtectedRoute adminOnly><UserManagement /></ProtectedRoute>} />
//       <Route path="/charges" element={<ProtectedRoute adminOnly><LabManagement /></ProtectedRoute>} />
//       <Route path="/settings" element={<ProtectedRoute adminOnly><Settings /></ProtectedRoute>} />

//       {/* Catch All */}
//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// };

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <AuthProvider>
//       <TooltipProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <AppRoutes />
//         </BrowserRouter>
//       </TooltipProvider>
//     </AuthProvider>
//   </QueryClientProvider>
// );

// export default App;


import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Labs from "./pages/Labs";
import MyBookings from "./pages/MyBookings";
import AllBookings from "./pages/AllBookings";
import Analytics from "./pages/Analytics";
import UserManagement from "./pages/UserManagement";
import LabManagement from "./pages/LabManagement";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({
  children, adminOnly = false
}) => {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (adminOnly && user?.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
};

const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
    <Route path="/labs" element={<ProtectedRoute><Labs /></ProtectedRoute>} />
    <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    <Route path="/all-bookings" element={<ProtectedRoute adminOnly><AllBookings /></ProtectedRoute>} />
    <Route path="/analytics" element={<ProtectedRoute adminOnly><Analytics /></ProtectedRoute>} />
    <Route path="/users" element={<ProtectedRoute adminOnly><UserManagement /></ProtectedRoute>} />
    <Route path="/charges" element={<ProtectedRoute adminOnly><LabManagement /></ProtectedRoute>} />
    <Route path="/settings" element={<ProtectedRoute adminOnly><Settings /></ProtectedRoute>} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;