import React from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const procurementData = [
  { month: "Jan", value: 40 },
  { month: "Feb", value: 55 },
  { month: "Mar", value: 70 },
  { month: "Apr", value: 60 },
  { month: "May", value: 85 },
  { month: "Jun", value: 95 },
];

const riskData = [
  { month: "Jan", risks: 8 },
  { month: "Feb", risks: 6 },
  { month: "Mar", risks: 5 },
  { month: "Apr", risks: 7 },
  { month: "May", risks: 4 },
  { month: "Jun", risks: 3 },
];

const vendorData = [
  { name: "Active", value: 65 },
  { name: "Pending", value: 20 },
  { name: "Inactive", value: 15 },
];

const COLORS = ["#1976d2", "#ed6c02", "#d32f2f"];

function Reports() {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" mb={3}>
        Reports & Analytics
      </Typography>

      <Grid container spacing={3}>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" mb={2}>
              Monthly Procurement
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={procurementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#1976d2" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" mb={2}>
              Risk Trend
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={riskData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="risks"
                  stroke="#2e7d32"
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" mb={2}>
              Vendor Status
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={vendorData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {vendorData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

      </Grid>
    </Box>
  );
}

export default Reports;