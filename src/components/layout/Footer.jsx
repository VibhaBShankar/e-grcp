import React from "react";
import { Box, Typography } from "@mui/material";

function Footer() {
  return (
    <Box
      sx={{
        textAlign: "center",
        p: 2,
        borderTop: "1px solid #ddd",
        backgroundColor: "#fff",
      }}
    >
      <Typography variant="body2">
        © 2026 Enterprise GRCP Platform
      </Typography>
    </Box>
  );
}

export default Footer;