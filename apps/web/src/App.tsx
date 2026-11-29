import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/query-client';
import ClientLayout from './components/ClientLayout';
import AdminLayout from './components/admin/AdminLayout';

import Home from './pages/Home';
import About from './pages/About';
import Booking from './pages/Booking';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import Success from './pages/Success';
import MyBookings from './pages/MyBookings';
import Dashboard from './pages/admin/Dashboard';
import Verification from './pages/admin/Verification';
import Schedule from './pages/admin/Schedule';
import OfflineBooking from './pages/admin/OfflineBooking';
import Finance from './pages/admin/Finance';
import Settings from './pages/admin/Settings';
import Login from './pages/Login';
import { useSession } from './lib/auth-client';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="min-h-screen bg-background flex justify-center items-center">
        <span className="material-symbols-outlined animate-spin text-primary-fixed text-4xl">autorenew</span>
      </div>
    );
  }

  if (!session?.user) {
    return <Navigate to="/login" replace />;
  }

  // Allow any logged in user for now. Could check session.user.role === 'admin' 
  // but customer bookings also require auth. We could separate AdminRoute later.
  return <>{children}</>;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Core Isolated Auth Flow */}
          <Route path="/login" element={<Login />} />

          {/* Client Routes */}
          <Route element={<ClientLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/success" element={<Success />} />
            <Route path="/my-bookings" element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            } />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="verification" element={<Verification />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="offline" element={<OfflineBooking />} />
            <Route path="finance" element={<Finance />} />
            <Route path="settings" element={<Settings />} />
            {/* Add more admin routes here */}
          </Route>
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;

