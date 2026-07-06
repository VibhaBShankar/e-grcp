import React from "react";
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Chip,
} from "@mui/material";

const notifications = [
  {
    id: 1,
    title: "Procurement Request Approved",
    description: "Request #1002 has been approved.",
    status: "Success",
  },
  {
    id: 2,
    title: "Vendor Registration Pending",
    description: "Vendor ABC Technologies is awaiting approval.",
    status: "Pending",
  },
  {
    id: 3,
    title: "Compliance Violation",
    description: "ISO 27001 certification expired.",
    status: "Critical",
  },
  {
    id: 4,
    title: "Audit Completed",
    description: "Quarterly audit finished successfully.",
    status: "Success",
  },
];

function Notifications() {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" mb={3}>
        Notification Center
      </Typography>

      <Paper>
        <List>
          {notifications.map((item) => (
            <ListItem
              key={item.id}
              divider
              secondaryAction={
                <Chip
                  label={item.status}
                  color={
                    item.status === "Success"
                      ? "success"
                      : item.status === "Pending"
                      ? "warning"
                      : "error"
                  }
                />
              }
            >
              <ListItemText
                primary={item.title}
                secondary={item.description}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
}

export default Notifications;