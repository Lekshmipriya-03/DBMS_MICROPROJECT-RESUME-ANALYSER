import React from "react";
import { AppBar, Toolbar, Button, Box, Typography } from "@mui/material";
import { Link, Outlet, useNavigate } from "react-router-dom";

const loggedInNavItems = [
  { label: "Upload Resume", path: "/dashboard/upload" },
  { label: "Search Resume", path: "/dashboard/search" },
  { label: "Evaluate", path: "/dashboard/evaluate" },
];

const LoggedinNavbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: "#6a1b9a" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            component={Link}
            to="/dashboard/upload"
            sx={{ fontWeight: "bold", color: "#f3e5f5", textDecoration: "none" }}
          >
            <img
              src="https://i.ibb.co/6Xb4L6J/resumate-logo.png"
              alt="Resumate Logo"
              style={{ width: 40, verticalAlign: "middle", marginRight: 8 }}
            />
            ResuMate
          </Typography>
          <Box>
            {loggedInNavItems.map(({ label, path }) => (
              <Button
                key={label}
                component={Link}
                to={path}
                sx={{ color: "#f3e5f5", textTransform: "none", ml: 2 }}
              >
                {label}
              </Button>
            ))}
            <Button onClick={handleLogout} sx={{ color: "#f3e5f5", ml: 2 }}>
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <Outlet />
    </>
  );
};

export default LoggedinNavbar;
