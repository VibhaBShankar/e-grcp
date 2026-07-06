import React from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  LinearProgress,
} from "@mui/material";

const risks = [
  {
    title: "Financial Risk",
    level: 80,
  },
  {
    title: "Operational Risk",
    level: 60,
  },
  {
    title: "Compliance Risk",
    level: 45,
  },
  {
    title: "Cyber Security",
    level: 90,
  },
];

function Risk() {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" mb={3}>
        Risk Center
      </Typography>

      <Grid container spacing={3}>
        {risks.map((risk) => (
          <Grid item xs={12} md={6} key={risk.title}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6">
                {risk.title}
              </Typography>

              <Typography sx={{ mt: 2 }}>
                Risk Score : {risk.level}%
              </Typography>

              <LinearProgress
                variant="determinate"
                value={risk.level}
                sx={{
                  mt: 2,
                  height: 10,
                  borderRadius: 5,
                }}
              />
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Risk;