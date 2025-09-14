import { Routes, Route } from "react-router-dom";
import MyNavbar from "./components/Navbar";
import Users from "./pages/Users";
import About from "./pages/About";

export default function App() {
  return (
    <div>
      <MyNavbar />
      <div className="container">
        <Routes>
          <Route path="/users" element={<Users />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<h1>404 | Not Found</h1>} />
        </Routes>
      </div>
    </div>
  );
}
