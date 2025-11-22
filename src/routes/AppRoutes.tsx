import { Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import AppShell from '../layouts/AppShell';

// Auth pages
import LoginPage from '../pages/auth/LoginPage';
import SignupPage from '../pages/auth/SignupPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';

// Main pages
import DashboardPage from '../pages/DashboardPage';
import ProductsPage from '../pages/ProductsPage';
import ReceiptsPage from '../pages/ReceiptsPage';
import DeliveryOrdersPage from '../pages/DeliveryOrdersPage';
import InternalTransfersPage from '../pages/InternalTransfersPage';
import StockAdjustmentsPage from '../pages/StockAdjustmentsPage';
import MoveHistoryPage from '../pages/MoveHistoryPage';
import ProfilePage from '../pages/ProfilePage';

export default function AppRoutes() {
  // Always render dashboard as index for AppShell
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password/*" element={<ForgotPasswordPage />} />
      </Route>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="receipts" element={<ReceiptsPage />} />
        <Route path="delivery-orders" element={<DeliveryOrdersPage />} />
        <Route path="internal-transfers" element={<InternalTransfersPage />} />
        <Route path="stock-adjustments" element={<StockAdjustmentsPage />} />
        <Route path="move-history" element={<MoveHistoryPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}