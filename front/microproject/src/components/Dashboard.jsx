import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import UploadResume from "./UploadResume";
import SearchResume from "./SearchResume";
import Evaluate from "./Evaluate";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("upload"); // default tab

  const renderTab = () => {
    switch (activeTab) {
      case "upload":
        return <UploadResume />;
      case "search":
        return <SearchResume />;
      case "evaluate":
        return <Evaluate />;
      default:
        return <UploadResume />;
    }
  };

  return (
    <Box>
      {/* Dashboard Navbar */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, my: 2, flexWrap: "wrap" }}>
        <Button
          variant={activeTab === "upload" ? "contained" : "outlined"}
          onClick={() => setActiveTab("upload")}
        >
          Upload Resume
        </Button>
        <Button
          variant={activeTab === "search" ? "contained" : "outlined"}
          onClick={() => setActiveTab("search")}
        >
          Search Resume
        </Button>
        <Button
          variant={activeTab === "evaluate" ? "contained" : "outlined"}
          onClick={() => setActiveTab("evaluate")}
        >
          Evaluate
        </Button>
      </Box>
      <Box sx={{ mt: 3 }}>
        {renderTab()}
      </Box>
    </Box>
  );
};

export default Dashboard;