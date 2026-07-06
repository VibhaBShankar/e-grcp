import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  FormControlLabel,
  Switch,
  TextField,
  Button,
} from "@mui/material";

function Settings() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" mb={3}>
        Settings
      </Typography>

      <Paper sx={{ p: 3 }}>

        <TextField
          fullWidth
          label="Organization Name"
          defaultValue="Enterprise GRCP"
          sx={{ mb: 3 }}
        />

        <TextField
          fullWidth
          label="Administrator Email"
          defaultValue="admin@enterprise.com"
          sx={{ mb: 3 }}
        />

        <FormControlLabel
          control={
            <Switch
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
          }
          label="Enable Dark Mode"
        />

        <Box mt={3}>
          <Button variant="contained">
            Save Settings
          </Button>
        </Box>

      </Paper>
    </Box>
  );
}

export default Settings;