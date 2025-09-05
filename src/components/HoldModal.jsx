import React, { useState } from "react";
import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button } from "@mui/material";

export default function HoldModal({ open, onClose, onSubmit }) {
  const [reason, setReason] = useState("");
  const [holdUntil, setHoldUntil] = useState("");

  const handleSubmit = () => {
    onSubmit({ reason: reason || null, hold_until: holdUntil || null });
    setReason("");
    setHoldUntil("");
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Hold Notification</DialogTitle>
      <DialogContent>
        <TextField
          label="Reason (optional)"
          fullWidth
          multiline
          rows={3}
          margin="normal"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
        <TextField
          label="Hold Until (YYYY-MM-DD)"
          fullWidth
          margin="normal"
          value={holdUntil}
          onChange={(e) => setHoldUntil(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">Hold</Button>
      </DialogActions>
    </Dialog>
  );
}
