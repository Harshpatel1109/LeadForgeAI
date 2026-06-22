import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import LeadHistory from './pages/LeadHistory';
import Pricing from './pages/Pricing';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import DashboardLayout from './components/layout/DashboardLayout';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      {/* Toast Notification Container */}
      <Toaster 
        position="top-right" 
        theme="dark" 
        richColors 
        closeButton 
        toastOptions={{
          style: {
            background: 'rgba(13, 12, 33, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(16px)',
            color: '#fff',
          }
        }}
      />

      <Routes>
        {/* Public Landing & Auth Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Private Dashboard Scope (Wrapped with Sidebar & Top navigation headers) */}
        <Route 
          path="/dashboard" 
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/history" 
          element={
            <DashboardLayout>
              <LeadHistory />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/pricing" 
          element={
            <DashboardLayout>
              <Pricing />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/settings" 
          element={
            <DashboardLayout>
              <Settings />
            </DashboardLayout>
          } 
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
