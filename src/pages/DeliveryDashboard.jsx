import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import useNotifications from "../hooks/useNotifications";
import { actOnNotification, getNotifications } from "../api/notifications";
import NotificationCard from "../components/NotificationCard";
import HoldModal from "../components/HoldModal";
import { Box, Button, CircularProgress, Typography } from "@mui/material";

export default function DeliveryDashboard() {
    const { user, isAuthReady } = useAuth();
    const [notifications, setNotifications] = useState([]);
    const [holdOpen, setHoldOpen] = useState(false);
    const [holdTarget, setHoldTarget] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Use the real-time hook to listen for new notifications
    useNotifications(user?.id, (n) => {
        setNotifications((prev) => [n, ...prev]);
        setIsLoading(false);
    });

    const fetchNotifications = async () => {
        if (!user?.id) {
            console.log("User ID not available yet. Skipping fetch.");
            return;
        }

        setIsLoading(true);
        try {
            const res = await getNotifications();
            setNotifications(res.data.data || []);
        } catch (error) {
            console.error("Failed to fetch notifications:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // Fetch notifications only when the user is authenticated and the component mounts
    useEffect(() => {
        if (isAuthReady) {
            fetchNotifications();
        }
    }, [isAuthReady]);

    const handleAction = async (id, action) => {
        if (action === "hold") {
            setHoldTarget(id);
            setHoldOpen(true);
            return;
        }
        await actOnNotification(id, { action });
        // After an action, re-fetch notifications to get the latest state
        fetchNotifications();
    };

    const onHoldSubmit = async (payload) => {
        await actOnNotification(holdTarget, { action: "hold", ...payload });
        setHoldOpen(false);
        setHoldTarget(null);
        fetchNotifications();
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>Delivery Dashboard</Typography>
            <Button variant="outlined" onClick={fetchNotifications} sx={{ mb: 2 }}>Refresh</Button>
            
            {isLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <CircularProgress />
                </Box>
            ) : (
                notifications.length > 0 ? (
                    notifications.map((n) => (
                        <NotificationCard key={n.id} notification={n} onAction={handleAction} />
                    ))
                ) : (
                    <Typography variant="body1" sx={{ mt: 3 }}>
                        No new notifications.
                    </Typography>
                )
            )}

            <HoldModal open={holdOpen} onClose={() => setHoldOpen(false)} onSubmit={onHoldSubmit} />
        </Box>
    );
}