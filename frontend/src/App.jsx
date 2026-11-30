
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Websites from "./pages/Websites";
import Git from "./pages/Git";
import Tutorials from "./pages/Tutorials";
import Languages from "./pages/Languages";
import Favorites from "./pages/Favorites";
import Login from "./pages/Login";

import AddResourceForm from "./components/AddResourceForm";
import ErrorBoundary from "./components/ErrorBoundary";
import Crash from "./components/Crash";

function App() {
  return (
    <>
      <Navbar />

      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />

        <div className="flex-1 min-w-0">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/websites" element={<Websites />} />
              <Route path="/git" element={<Git />} />
              <Route path="/tutorials" element={<Tutorials />} />
              <Route path="/languages" element={<Languages />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/add" element={<AddResourceForm />} />
              <Route path="/login" element={<Login />} />
              <Route path="/crash" element={<Crash />} />
            </Routes>
          </ErrorBoundary>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;
