import React, { useState } from "react";
import { Box, Typography, TextField } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

const rows = [
  {
    id: 1,
    vendor: "ABC Technologies",
    category: "Software",
    location: "Bangalore",
    status: "Active",
  },
  {
    id: 2,
    vendor: "Global Supplies",
    category: "Office",
    location: "Mumbai",
    status: "Pending",
  },
  {
    id: 3,
    vendor: "Delta Logistics",
    category: "Transport",
    location: "Chennai",
    status: "Inactive",
  },
  {
    id: 4,
    vendor: "Tech World",
    category: "Hardware",
    location: "Hyderabad",
    status: "Active",
  },
  {
    id: 5,
    vendor: "Prime Services",
    category: "Consulting",
    location: "Delhi",
    status: "Pending",
  },
];

const columns = [
  { field: "id", headerName: "ID", width: 90 },
  { field: "vendor", headerName: "Vendor", flex: 1 },
  { field: "category", headerName: "Category", flex: 1 },
  { field: "location", headerName: "Location", flex: 1 },
  { field: "status", headerName: "Status", flex: 1 },
];

function Vendor() {
  const [search, setSearch] = useState("");

  const filteredRows = rows.filter((row) =>
    row.vendor.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" mb={3}>
        Vendor Management
      </Typography>

      <TextField
        fullWidth
        label="Search Vendor"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      <Box sx={{ height: 450 }}>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          pageSizeOptions={[5, 10]}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5,
              },
            },
          }}
        />
      </Box>
    </Box>
  );
}

export default Vendor;