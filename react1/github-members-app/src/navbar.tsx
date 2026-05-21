import React from "react";
import { Link } from "react-router-dom";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";

export const Navbar: React.FC = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Laboratorio React
        </Typography>
        <Button color="inherit" component={Link} to="/list">
          Github
        </Button>
        <Button color="inherit" component={Link} to="/rick-and-morty">
          Rick y Morty
        </Button>
      </Toolbar>
    </AppBar>
  );
};