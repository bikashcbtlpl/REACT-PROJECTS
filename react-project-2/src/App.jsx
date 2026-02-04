import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BlogProvider } from "../context/BlogContext";

import Navbar from "../components/Navbar";
import Home from "../pages/Home";
import BlogDetails from "../pages/BlogDetails";
import Admin from "../pages/Admin";

function App() {
  return (
    <BlogProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </BrowserRouter>
    </BlogProvider>
  );
}

export default App;
