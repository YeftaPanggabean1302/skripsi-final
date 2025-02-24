import React, { useEffect, useState } from "react";
import { InertiaHead, Link, usePage } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute } from "@/Enums/Route";
import Swal from "sweetalert2";
import "../../css/toast.css";
import "../../css/dropdown-header.css";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { Tooltip } from "react-tooltip";
// import Sidebar from "./Components/sidebar";
import SidebarCustom from "./Components/SidebarCustom";
import TopNav from "./Components/TopNav";

type MainProps = {
    children: React.ReactNode;
    header?: string;
    title: string;
    secondTitle: any;
    hasSecondTitle?: boolean;
    titleLinks?: string[];
};

const MainPUMK: React.FC<MainProps> = ({
    children,
    header = "",
    title,
    secondTitle,
    hasSecondTitle = true,
    titleLinks = [],
}) => {
    const segment = window.location.pathname.split("/");
    const currentRoutes = segment[2];

    const currentRoutesTwo = segment[3];
    const showDokument = [
        "assessment",
        "memo-penyalur",
        "pks",
        "verifikasi",
        "fpkk",
        "spm-pum",
    ];

    const { props } = usePage(); // Destructure the props object
    const [isOpen, setIsOpen] = useState(false);
    const [newNotification, setnewNotification] = useState(false);
    const [reminderList, setReminderList] = useState([]);

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    const logoutHandler = () => {
        const isOk = confirm("Are you sure to logout?");
        if (isOk) Inertia.post(EndpointRoute.Logout, {}, { replace: true });
    };

    const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        iconColor: "white",
        customClass: {
            popup: "colored-toast",
        },
        showConfirmButton: false,
        timer: 3000, // 3 seconds
        timerProgressBar: true,
    });

    const ReadAllReminder = () => {
        // Get the current reminders from the state
        const updatedReminderList = reminderList.map((reminder) => ({
            ...reminder,
            is_read: true, // Mark all reminders as read
        }));

        // Update the state with the new reminder list
        setReminderList(updatedReminderList);

        // Update local storage to reflect that all reminders have been read
        const readNotifications = updatedReminderList.map(
            (reminder) => reminder.id,
        );
        localStorage.setItem(
            "readNotifications",
            JSON.stringify(readNotifications),
        );

        // Update the newNotification state to false since all are read
        setnewNotification(false);
    };

    const checkAllReadedReminder = (reminderListParams: any) => {
        // Check if reminder is already read on localstorage
        const readNotifications =
            JSON.parse(localStorage.getItem("readNotifications")) || [];

        // Combine the logic into a single state update
        const updatedReminderList = reminderListParams.map((list) => ({
            ...list,
            is_read: readNotifications.includes(list.id),
        }));

        // Determine if any reminder is unread
        const anyUnread = updatedReminderList.some(
            (reminder) => !reminder.is_read,
        );

        setnewNotification(anyUnread);

        // Show Alert if Any New Notification Appear
        if (anyUnread) {
            // Handle the session expired case here (e.g., redirect to login)
            Swal.fire({
                title: "Warning!",
                text: "New Notification, Silahkan Cek Icon Bell!",
                icon: "warning",
                showConfirmButton: false,
                allowEscapeKey: false,
                allowOutsideClick: false,
                timer: 3000, // Show alert for 1,5 seconds
                timerProgressBar: true,
            });
        }

        // Only update the reminder list if it has changed
        if (
            JSON.stringify(reminderList) !== JSON.stringify(updatedReminderList)
        ) {
            setReminderList(updatedReminderList);
        }
    };

    useEffect(() => {
        // If there's a success message, show a success toast
        if (props?.success) {
            Toast.fire({
                icon: "success", // Icon type: success
                title: props?.success,
            });
        }

        // If there's an error message, show an error toast
        if (props?.error) {
            Toast.fire({
                icon: "error", // Icon type: error
                title: props?.error,
            });
        }

        // If There's any reminder
        if (props?.reminder) {
            checkAllReadedReminder(props?.reminder);
        }
    }, [props]); //

    return (
        <div className={`${isOpen ? "open" : ""}`}>
            <InertiaHead title={`${title !== "" ? `${title} - ` : ``} PUMK`} />

            <SidebarCustom />
            <div id="right-panel" className="right-panel">
                <TopNav
                    header={header}
                    title={title}
                    secondTitle={secondTitle}
                    hasSecondTitle={hasSecondTitle}
                    titleLinks={titleLinks}
                />

                <div className="content m-3">{children}</div>
            </div>
        </div>
    );
};

export default MainPUMK;
