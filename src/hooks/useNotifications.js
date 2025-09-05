import { useEffect } from "react";
import echo from "../echo";

export default function useNotifications(userId, onNewNotification) {
  useEffect(() => {
    if (!userId) return;
    const channel = echo.private(`user.${userId}`);
    channel.listen(".notification.created", (event) => {
      // some broadcasts may send event name without dot; adapt if needed
      onNewNotification(event.notification || event);
    });
    return () => {
      channel.stopListening(".notification.created");
      channel.unsubscribe();
    };
  }, [userId, onNewNotification]);
}
