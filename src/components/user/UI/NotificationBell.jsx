import { useState } from "react";
import { IconButton, Popover, Divider } from "@mui/material";
import { IoNotificationsOutline } from "react-icons/io5";
import { useMutation, useQuery } from "@apollo/client";
import moment from "moment";
import { GET_NOTIFICATIONS_QUERY, MARK_NOTIFICATION_AS_READ_MUTATION } from "../../../mutations/notifications";

function NotificationBell() {
    const [ anchorEl, setAnchorEl ] = useState(null);
    const { data, loading, refetch } = useQuery(GET_NOTIFICATIONS_QUERY, {
        pollInterval: 60000,
    });
    const [ markAllAsRead ] = useMutation(MARK_NOTIFICATION_AS_READ_MUTATION);

    const rawData = data?.getNotifications?.data;
    const notifications = Array.isArray(rawData) ? rawData : rawData ? [rawData] : [];
    const unreadCount = notifications.filter((n) => !n.read).length;
    const open = Boolean(anchorEl);

    const handleMarkAllRead = async () => {
        try {
            await markAllAsRead();
            await refetch();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ position: "relative" }}>
                <IoNotificationsOutline size={22} className="text-custom-gray" />
                {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white leading-none">
                        {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                )}
            </IconButton>
            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                slotProps={{ paper: { sx: { width: 340, borderRadius: 3, mt: 1 } } }}
            >
                <div className="flex items-center justify-between px-4 py-3">
                    <span className="font-heading font-semibold text-custom-black">Notifications</span>
                    {unreadCount > 0 && (
                        <button
                            type="button"
                            onClick={handleMarkAllRead}
                            className="text-xs font-semibold text-green-700 hover:underline"
                        >
                            Mark all as read
                        </button>
                    )}
                </div>
                <Divider />
                <div className="max-h-80 overflow-y-auto">
                    {
                        loading ? (
                            <div className="px-4 py-6 text-center text-sm text-custom-gray">Loading…</div>
                        ) : notifications.length === 0 ? (
                            <div className="px-4 py-6 text-center text-sm text-custom-gray">No notifications yet</div>
                        ) : (
                            notifications.map((n) => (
                                <div
                                    key={n.id}
                                    className={`px-4 py-3 border-b border-gray-50 last:border-b-0 ${!n.read ? "bg-green-50/60" : ""}`}
                                >
                                    <p className="text-sm text-custom-black">{n.message}</p>
                                    <span className="text-xs text-custom-gray">
                                        {n.createdAt ? moment(n.createdAt).fromNow() : ""}
                                    </span>
                                </div>
                            ))
                        )
                    }
                </div>
            </Popover>
        </>
    );
}

export default NotificationBell;
