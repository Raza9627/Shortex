import { useEffect } from "react";
import { BrowserRouter, Routes, Route,useParams } from "react-router-dom";

import Homepage from "./pages/Homepage";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import ChangePassword from "./pages/ChangePassword"
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Blog from "./pages/Blog";

const BACKEND_BASE = (import.meta.env.VITE_API_URL || "https://shortex-9k4h.vercel.app").replace(/\/+$/, "");

function ShortCodeRedirect() {
    const { shortCode } = useParams();

    useEffect(() => {
        if (!shortCode) return;
        window.location.replace(`${BACKEND_BASE}/${encodeURIComponent(shortCode)}`);
    }, [shortCode]);

    return null;
}

const App = () => {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Homepage />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/privacy" element={<Privacy />} />

                <Route path="/terms" element={<Terms />} />
 
               <Route path="/change-password" element={<ChangePassword />} />

               <Route path="/forgot-password" element={<ForgotPassword />} />
               <Route path="/reset-password/:token" element={<ResetPassword />} />
               <Route path="/blog" element={<Blog />} />
               <Route path="/:shortCode" element={<ShortCodeRedirect />} />
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
};

export default App;