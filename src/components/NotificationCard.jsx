import React from "react";
import { Card, CardContent, Typography, Button, Box } from "@mui/material";

export default function NotificationCard({ notification, onAction }) {
  const campaign = notification.campaignRecipient?.campaign || {};
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{campaign.title || "No title"}</Typography>
        <Typography sx={{ mb: 1 }}>{campaign.description || ""}</Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button variant="contained" color="success" onClick={() => onAction(notification.id, "accept")}>Accept</Button>
          <Button variant="contained" color="error" onClick={() => onAction(notification.id, "reject")}>Reject</Button>
          <Button variant="contained" color="warning" onClick={() => onAction(notification.id, "hold")}>Hold</Button>
        </Box>
      </CardContent>
    </Card>
  );
}
