import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
} from "@mui/material";

const complianceData = [
  {
    id: 1,
    regulation: "ISO 27001",
    owner: "IT Department",
    dueDate: "15-08-2026",
    status: "Compliant",
  },
  {
    id: 2,
    regulation: "GDPR",
    owner: "Legal",
    dueDate: "20-07-2026",
    status: "Pending",
  },
  {
    id: 3,
    regulation: "SOC 2",
    owner: "Security",
    dueDate: "05-06-2026",
    status: "Non-Compliant",
  },
];

function Compliance() {
  const [search, setSearch] = useState("");

  const filteredData = complianceData.filter((item) =>
    item.regulation.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" mb={3}>
        Compliance Center
      </Typography>

      <TextField
        fullWidth
        label="Search Compliance"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Regulation</TableCell>
              <TableCell>Owner</TableCell>
              <TableCell>Due Date</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredData.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.regulation}</TableCell>
                <TableCell>{item.owner}</TableCell>
                <TableCell>{item.dueDate}</TableCell>
                <TableCell>
                  <Chip
                    label={item.status}
                    color={
                      item.status === "Compliant"
                        ? "success"
                        : item.status === "Pending"
                        ? "warning"
                        : "error"
                    }
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}

export default Compliance;