import React from "react";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import { exportToCSV } from "../../utils/exportCSV";

const procurementData = [
  {
    id: 1001,
    employee: "John Smith",
    department: "IT",
    amount: "$12500",
    status: "Pending",
  },
  {
    id: 1002,
    employee: "Sarah Johnson",
    department: "Finance",
    amount: "$8750",
    status: "Approved",
  },
  {
    id: 1003,
    employee: "Michael Brown",
    department: "HR",
    amount: "$3200",
    status: "Rejected",
  },
];

function Procurement() {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" mb={3}>
        Procurement Workspace
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        <TextField
          label="Search Procurement"
          size="small"
        />

        <Box>
          <Button
            sx={{ mr: 2 }}
            variant="outlined"
            onClick={() =>
              exportToCSV(procurementData, "procurement-report.csv")
            }
          >
            Export CSV
          </Button>

          <Button variant="contained">
            New Request
          </Button>
        </Box>
      </Box>

      <TableContainer component={Paper}>
        <Table>

          <TableHead>

            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Employee</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>

          </TableHead>

          <TableBody>

            {procurementData.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.employee}</TableCell>
                <TableCell>{item.department}</TableCell>
                <TableCell>{item.amount}</TableCell>
                <TableCell>{item.status}</TableCell>
              </TableRow>
            ))}

          </TableBody>

        </Table>
      </TableContainer>
    </Box>
  );
}

export default Procurement;