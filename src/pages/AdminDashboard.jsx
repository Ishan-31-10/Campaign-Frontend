import React, { useState, useEffect } from "react";
import { exportData } from "../api/admin";
import api from "../api/axios";
import { Box, Button, TextField, Typography } from "@mui/material";

export default function AdminDashboard() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    const res = await api.get("/actions"); // assume an endpoint for logs
    setLogs(res.data || []);
  };

  const handleExport = async () => {
    await exportData({ from, to, format: "csv" });
  };

  useEffect(()=>{ fetchLogs(); }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5">Admin Dashboard</Typography>
      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <TextField label="From (YYYY-MM-DD)" value={from} onChange={(e)=>setFrom(e.target.value)} />
        <TextField label="To (YYYY-MM-DD)" value={to} onChange={(e)=>setTo(e.target.value)} />
        <Button variant="contained" onClick={handleExport}>Export CSV</Button>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography variant="h6">Recent Actions</Typography>
        {logs.slice(0,50).map(l => (
          <Box key={l.id} sx={{ p:1, borderBottom: "1px solid #eee" }}>
            <div>{l.action} by {l.actor_id} on {l.created_at}</div>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
