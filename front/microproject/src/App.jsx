import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoggedinNavbar from "./components/LoggedinNavbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Aboutus from "./components/Aboutus";
import UploadResume from "./components/UploadResume";
import SearchResume from "./components/SearchResume";
import Evaluate from "./components/Evaluate";

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Navbar />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="about" element={<Aboutus />} />
      </Route>

      {/* Logged-in dashboard */}
      <Route path="/dashboard" element={<LoggedinNavbar />}>
        <Route index element={<UploadResume />} />
        <Route path="upload" element={<UploadResume />} />
        <Route path="search" element={<SearchResume />} />
        <Route path="evaluate" element={<Evaluate />} />
      </Route>
    </Routes>
  );
}

export default App;
