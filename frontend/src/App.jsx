import React, {useEffect, useState} from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AxiosInstance from "./context/AxiosInstance.js";
import Hero from "./components/Hero.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import CreateProfile from "./pages/CreateProfile.jsx";

function PrivateRoute({ children }) {
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await AxiosInstance.get("/auth/check");
        setAuthenticated(true);
      } catch (error) {
        setAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  if (authenticated === null) {
    return <div>Checking authentication...</div>;
  }

  return authenticated ? children : <Navigate to="/login" replace />;
}

// function PrivateRoute({ children }) {
//   const token = localStorage.getItem("token");
//   return token ? children : <Navigate to="/login" replace />;
// }

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-profile" element={<CreateProfile />} />
        <Route path="/profile" element={<Profile />} />
        <Route
          path="/main"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        {/* optional anything else */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
