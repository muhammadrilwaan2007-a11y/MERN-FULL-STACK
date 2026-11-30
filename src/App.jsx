import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Websites from "./pages/Websites";  
import Git from "./pages/Git";
import Tutorials from "./pages/Tutorials";
import Languages from "./pages/Languages";
import Favorites from "./pages/Favorites";
import AddResourceForm from "./components/AddResourceForm";
import Login from "./pages/Login";

function App() {
  return (
    <Router>
      <Navbar />

      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />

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
        </Routes>
      </div>

      <Footer />
    </Router>
  )
}

export default App
