import React from "react";
import { Routes, Route } from "react-router-dom";
import LoggedinNavbar from "./LoggedinNavbar";
import UploadResume from "./UploadResume";
import SearchResume from "./SearchResume";
import Evaluate from "./Evaluate";

const UserDashboard = () => {
  return (
    <>
      <LoggedinNavbar />
      <Routes>
        <Route path="upload" element={<UploadResume />} />
        <Route path="search" element={<SearchResume />} />
        <Route path="evaluate" element={<Evaluate />} />
      </Routes>
    </>
  );
};

export default UserDashboard;