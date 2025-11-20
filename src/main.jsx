// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import AppThemeProvider from "./ThemeContext";
import AdminAuthProvider from "./contexts/AdminAuthContext";
import NotificationProvider from "./contexts/NotificationContext";
import LoadingProvider from "./contexts/LoadingContext";
import { UserProfileProvider } from "./contexts/UserProfileContext";
import { UIProvider } from "./contexts/UIContext";  // 🔥 ADD THIS

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppThemeProvider>
        <AdminAuthProvider>
          <NotificationProvider>
            <LoadingProvider>
              <UserProfileProvider>
                <UIProvider>
                  <App />
                </UIProvider>
              </UserProfileProvider>
            </LoadingProvider>
          </NotificationProvider>
        </AdminAuthProvider>
      </AppThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
