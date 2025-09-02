import React, { useEffect, useState } from "react";
import { InertiaHead, Link, usePage } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute } from "@/Enums/Route";
import Swal from "sweetalert2";
import "../../css/toast.css";
import "../../css/dropdown-header.css";
import SidebarCustomTJSL from "./Components/SidebarCustomTJSL";
import TopNavTJSL from "./Components/TopNavTJSL";
import { forEach } from "lodash";

type MainProps = {
    children: React.ReactNode;
    header?: string;
    title: string;
    secondTitle: any;
    hasSecondTitle?: boolean;
    titleLinks?: string[];
};

const MainTJSL: React.FC<MainProps> = ({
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
                iconColor: "#016a4b",
                title: typeof props?.success === "string" ? props.success : String(props.success),
            });
        }

        // If there's an error message, show an error toast
        if (props?.error) {
            // If error is an object with 'errors' array, show each error as a toast
            if (
                typeof props.error === "object" &&
                props.error !== null &&
                "errors" in props.error
            ) {
                const errors =
                    (props.error as { errors?: string[] }).errors || [];
                forEach(errors, (i: string) => {
                    const errorMessage = i.includes(".")
                        ? i.substring(i.indexOf(".") + 1)
                        : i;
                    Toast.fire({
                        icon: "error",
                        title: errorMessage,
                    });
                });
            } else {
                Toast.fire({
                    icon: "error",
                    title: typeof props.error === "string" ? props.error : String(props.error),
                });
            }
        }

        // If There's any reminder
        if (props?.reminder) {
            checkAllReadedReminder(props?.reminder);
        }
    }, [props]); //

    return (
        <div className={`${isOpen ? "open" : ""}`}>
            <InertiaHead title={`${title !== "" ? `${title} - ` : ``} TJSL`} />

            <SidebarCustomTJSL />
            <div id="right-panel" className="right-panel">
                <TopNavTJSL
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

export default MainTJSL;
