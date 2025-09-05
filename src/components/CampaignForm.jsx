import React, { useState, useEffect } from "react";
import { TextField, Button, Box, Checkbox, FormControlLabel, FormGroup, Select, MenuItem, InputLabel, FormControl, Alert } from "@mui/material";
import { createCampaign, shareCampaign } from "../api/campaigns";
import api from "../api/axios";

export default function CampaignForm({ onCreated }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [assetsLink, setAssetsLink] = useState("");
    const [priority, setPriority] = useState("medium");
    const [dueDate, setDueDate] = useState("");
    const [users, setUsers] = useState([]);
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [formError, setFormError] = useState("");

    useEffect(() => {
        // Load delivery users for selection
        api.get("/admin/users").then((res) => {
            // Filter users to only show 'delivery' role
            setUsers(res.data.filter(u => u.role === 'delivery') || []);
        }).catch(() => setUsers([]));
    }, []);

    const validateForm = () => {
        if (!title.trim()) {
            setFormError("Title is required.");
            return false;
        }
        if (assetsLink && !assetsLink.startsWith("http")) {
            setFormError("Assets link must be a valid URL.");
            return false;
        }
        setFormError("");
        return true;
    };

    const handleCreate = async () => {
        if (!validateForm()) {
            return;
        }

        try {
            const camp = await createCampaign({ 
                title, 
                description, 
                assets_link: assetsLink, 
                priority, 
                due_date: dueDate 
            });

            if (selectedUsers.length) {
                await shareCampaign(camp.data.id, { recipients: selectedUsers });
            }
            onCreated && onCreated(camp.data);
            alert("Campaign created and shared successfully!");
            // Reset form fields after successful creation
            setTitle("");
            setDescription("");
            setAssetsLink("");
            setPriority("medium");
            setDueDate("");
            setSelectedUsers([]);
        } catch (error) {
            console.error("Failed to create campaign:", error.response?.data);
            setFormError("Failed to create campaign: " + JSON.stringify(error.response?.data?.errors));
        }
    };

    return (
        <Box sx={{ display: "grid", gap: 2, padding: 3, border: "1px solid #ccc", borderRadius: 2 }}>
            {formError && <Alert severity="error">{formError}</Alert>}
            <TextField
                label="Campaign Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <TextField 
                label="Description" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                multiline 
                rows={3}
            />
            <TextField 
                label="Assets Link" 
                value={assetsLink} 
                onChange={(e) => setAssetsLink(e.target.value)} 
                type="url"
            />
            <TextField
                label="Due Date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
            />
            <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                    value={priority}
                    label="Priority"
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <MenuItem value="low">Low</MenuItem>
                    <MenuItem value="medium">Medium</MenuItem>
                    <MenuItem value="high">High</MenuItem>
                </Select>
            </FormControl>
            <FormGroup>
                {users.map(u => (
                    <FormControlLabel
                        key={u.id}
                        control={<Checkbox checked={selectedUsers.includes(u.id)} onChange={(e) => {
                            setSelectedUsers(prev => e.target.checked ? [...prev, u.id] : prev.filter(x => x !== u.id));
                        }} />}
                        label={`${u.name} (${u.role})`}
                    />
                ))}
            </FormGroup>
            <Button variant="contained" onClick={handleCreate}>Create & Share</Button>
        </Box>
    );
}