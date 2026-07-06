import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
} from "@mui/material";

const auditLogs = [
  {
    id: 1,
    user: "Admin",
    action: "Created Procurement Request",
    module: "Procurement",
    date: "2026-07-06",
    status: "Success",
  },
  {
    id: 2,
    user: "Manager",
    action: "Approved Vendor",
    module: "Vendor",
    date: "2026-07-05",
    status: "Success",
  },
  {
    id: 3,
    user: "Auditor",
    action: "Compliance Review",
    module: "Compliance",
    date: "2026-07-04",
    status: "Pending",
  },
  {
    id: 4,
    user: "Risk Officer",
    action: "Updated Risk Level",
    module: "Risk",
    date: "2026-07-03",
    status: "Failed",
  },
];

function Audit() {
  const [search, setSearch] = useState("");

  const filteredLogs = auditLogs.filter(
    (log) =>
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.module.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" mb={3}>
        Audit Center
      </Typography>

      <TextField
        fullWidth
        label="Search Audit Logs"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Action</TableCell>
              <TableCell>Module</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell>{log.id}</TableCell>
                <TableCell>{log.user}</TableCell>
                <TableCell>{log.action}</TableCell>
                <TableCell>{log.module}</TableCell>
                <TableCell>{log.date}</TableCell>
                <TableCell>
                  <Chip
                    label={log.status}
                    color={
                      log.status === "Success"
                        ? "success"
                        : log.status === "Pending"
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

export default Audit;