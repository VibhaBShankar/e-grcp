import React from "react";
import { Box, Toolbar } from "@mui/material";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function MainLayout({ children, mode, setMode }) {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
        }}
      >
        <Header mode={mode} setMode={setMode} />

        <Toolbar />

        <Box sx={{ p: 3 }}>
          {children}
        </Box>

        <Footer />
      </Box>
    </Box>
  );
}

export default MainLayout;