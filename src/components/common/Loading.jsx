import React from "react";
import {
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";

function Loading({ text = "Loading..." }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "60vh",
      }}
    >
      <CircularProgress size={60} />

      <Typography
        variant="h6"
        sx={{ mt: 3 }}
      >
        {text}
      </Typography>
    </Box>
  );
}

export default Loading;