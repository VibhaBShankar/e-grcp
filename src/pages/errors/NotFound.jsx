import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography variant="h1" color="primary" fontWeight="bold">
        404
      </Typography>

      <Typography variant="h4" sx={{ mt: 2 }}>
        Page Not Found
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mt: 2, mb: 4 }}
      >
        Sorry, the page you're looking for doesn't exist.
      </Typography>

      <Button
        variant="contained"
        component={Link}
        to="/dashboard"
      >
        Back to Dashboard
      </Button>
    </Box>
  );
}

export default NotFound;