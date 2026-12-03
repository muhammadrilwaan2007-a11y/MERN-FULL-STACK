import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import Login from "./pages/Login";

function App() {

    const isLoggedIn = Boolean(localStorage.getItem("token"));

    return (
        <Routes>

            <Route
                path="/"
                element={<Navigate to="/dashboard" />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/dashboard"
                element={
                    isLoggedIn
                        ? <Dashboard />
                        : <Navigate to="/login" />
                }
            />

        </Routes>
    );
}

export default App;