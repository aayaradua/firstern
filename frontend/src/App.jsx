// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { BookmarkProvider } from "./context/BookmarkContext";
import LandingPage from "./pages/LandingPage";
import OpportunitiesPage from "./pages/OpportunitiesPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import VerifyEmail from "./pages/VerifyEmail";
import ResendVerification from "./pages/ResendVerification";
import CheckEmail from "./pages/CheckEmail";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardHome from "./pages/DashboardHome";
import BookmarkPage from "./pages/BookmarkPage";
import SettingsPage from "./pages/SettingsPage";
import OpportunitiesPosting from "./pages/OpportunitiesPosting";
import Dashboard from "./pages/Dashboard";            
import AdminDashboard from "./pages/AdminDashboard";  
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import RemoveInternship from "./pages/RemoveInternship";
import AddAdmin from "./pages/AddAdmin.jsx";
import ApplicationPage from "./pages/ApplicationsPage";
import LogoutButton from "./components/LogoutButton.jsx";


export default function App() {
  return (
    <AuthProvider>
      <BookmarkProvider>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/landing" element={<LandingPage />} />
          <Route path="/opportunities-page" element={<OpportunitiesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/check-email" element={<CheckEmail />} />
          <Route path="/verify-email/:verificationToken" element={<VerifyEmail />} />
          <Route path="/resend-verification" element={<ResendVerification />} />
          <Route path="/unauthorize" element={<UnauthorizedPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
          

          
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="add" element={<OpportunitiesPosting />} />
            <Route path="remove" element={<RemoveInternship />} />
            <Route path="add-admin" element={<AddAdmin />} />
          </Route>

          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="applications" element={<ApplicationPage />} />
            <Route path="bookmarks" element={<BookmarkPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      </BookmarkProvider>
    </AuthProvider>
  );
}
