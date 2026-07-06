import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

import Dashboard from "../pages/dashboard/Dashboard";
import Procurement from "../pages/procurement/Procurement";
import Vendor from "../pages/vendor/Vendor";
import Risk from "../pages/risk/Risk";
import Compliance from "../pages/compliance/Compliance";
import Audit from "../pages/audit/Audit";
import Reports from "../pages/reports/Reports";
import Notifications from "../pages/notifications/Notifications";
import Settings from "../pages/settings/Settings";
import NotFound from "../pages/errors/NotFound";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes({ mode, setMode }) {
  const withLayout = (Component) => (
    <ProtectedRoute>
      <MainLayout mode={mode} setMode={setMode}>
        <Component />
      </MainLayout>
    </ProtectedRoute>
  );

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route path="/dashboard" element={withLayout(Dashboard)} />
      <Route path="/procurement" element={withLayout(Procurement)} />
      <Route path="/vendors" element={withLayout(Vendor)} />
      <Route path="/risk" element={withLayout(Risk)} />
      <Route path="/compliance" element={withLayout(Compliance)} />
      <Route path="/audit" element={withLayout(Audit)} />
      <Route path="/reports" element={withLayout(Reports)} />
      <Route path="/notifications" element={withLayout(Notifications)} />
      <Route path="/settings" element={withLayout(Settings)} />

      {/* 404 Page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;