import React, { useState } from "react";
import CampaignForm from "../components/CampaignForm";
// import { useAuth } from "../contexts/AuthContext";
import { Paper, Box, Typography } from "@mui/material";
// import { getCampaign } from "../api/campaigns";

export default function SalesDashboard() {
//   const { user } = useAuth();
  const [created, setCreated] = useState(null);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5">Sales Dashboard</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <CampaignForm onCreated={(c) => { setCreated(c); alert("Campaign created"); }} />
      </Paper>

      {created && (
        <Paper sx={{ p: 2, mt: 3 }}>
          <Typography variant="h6">Last created</Typography>
          <Typography>{created.title}</Typography>
        </Paper>
      )}
    </Box>
  );
}
