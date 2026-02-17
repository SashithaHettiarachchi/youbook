import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";   // ✅ ADD THIS
import Admin from "./pages/Admin";
import ProtectedRoute from "./components/ProtectedRoute";



function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <Page>
              <Landing />
            </Page>
          }
        />
        <Route
          path="/login"
          element={
            <Page>
              <Login />
            </Page>
          }
        />
        <Route
          path="/register"
          element={
            <Page>
              <Register />
            </Page>
          }
        />
        <Route
          path="/home"
          element={
              <ProtectedRoute>
                <Page>
                  <Home />
                </Page>
              </ProtectedRoute>
          }
        />
        <Route
          path="/chat"
          element={
              <ProtectedRoute>
            <Page>
              <Chat />
            </Page>
          </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
              <ProtectedRoute>
            <Page>
              <Dashboard />
            </Page>
          </ProtectedRoute>
          }
        />
        {/* ✅ PROFILE ROUTE */}
        <Route
          path="/profile"
          element={
            <Page>
              <Profile />
            </Page>
          }
        />
        <Route path="/admin" element={<ProtectedRoute><Page><Admin /></Page></ProtectedRoute>} />

      </Routes>
    </AnimatePresence>
  );
}

function Page({ children }) {
  return (
    <motion.div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        color: "var(--text)",
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
