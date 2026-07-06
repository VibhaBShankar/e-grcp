import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const drawerWidth = 240;

const menus = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Procurement", path: "/procurement" },
  { name: "Vendors", path: "/vendors" },
  { name: "Risk", path: "/risk" },
  { name: "Compliance", path: "/compliance" },
  { name: "Audit", path: "/audit" },
  { name: "Reports", path: "/reports" },
  { name: "Notifications", path: "/notifications" },
  { name: "Settings", path: "/settings" },
];

function Sidebar() {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Toolbar />

      <List>
        {menus.map((menu) => (
          <ListItemButton
            key={menu.name}
            component={Link}
            to={menu.path}
            selected={location.pathname === menu.path}
          >
            <ListItemText primary={menu.name} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;