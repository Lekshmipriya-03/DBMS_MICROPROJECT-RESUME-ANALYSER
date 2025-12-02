import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, Outlet } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Login", path: "/login" },
  { label: "Signup", path: "/signup" },
  { label: "About Us", path: "/about" },
];

const Navbar = () => {
  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: "#6a1b9a" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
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
            {navItems.map(({ label, path }) => (
              <Button
                key={label}
                component={Link}
                to={path}
                sx={{ color: "#f3e5f5", textTransform: "none", ml: 2 }}
              >
                {label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <Outlet />
    </>
  );
};

export default Navbar;
