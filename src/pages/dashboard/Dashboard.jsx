import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import Loading from "../../components/common/Loading";

const cards = [
  {
    title: "Total Vendors",
    value: 248,
  },
  {
    title: "Open Risks",
    value: 16,
  },
  {
    title: "Compliance Score",
    value: "94%",
  },
  {
    title: "Audits Completed",
    value: 32,
  },
  {
    title: "Procurement Requests",
    value: 85,
  },
  {
    title: "Pending Approvals",
    value: 12,
  },
  {
    title: "Notifications",
    value: 9,
  },
  {
    title: "Reports Generated",
    value: 51,
  },
];

function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading text="Loading Dashboard..." />;
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" mb={3}>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.title}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                textAlign: "center",
              }}
            >
              <Typography variant="h6">
                {card.title}
              </Typography>

              <Typography
                variant="h4"
                sx={{ mt: 2 }}
              >
                {card.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Dashboard;