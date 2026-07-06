import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Switch,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { logout } from "../../redux/slices/authSlice";

function Header({ mode, setMode }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <AppBar position="fixed">
      <Toolbar>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1 }}
        >
          Enterprise Governance Platform
        </Typography>

        <Switch
          checked={mode === "dark"}
          onChange={() =>
            setMode(mode === "dark" ? "light" : "dark")
          }
        />

        <Button
          color="inherit"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;