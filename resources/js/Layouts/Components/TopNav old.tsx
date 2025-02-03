import React, { useEffect, useState } from "react";
// import "./TopNav.css"; // Import the CSS file
import Swal from "sweetalert2";
import { usePage } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute } from "@/Enums/Route";

const TopNav = ({ title, secondTitle = "", hasSecondTitle = false }) => {
    const { props } = usePage(); // Destructure the props object
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState(3); // Example notification count
    const [newNotification, setnewNotification] = useState(false);
    const [reminderList, setReminderList] = useState([]);

    const handleNotificationClick = () => {
        // Logic to handle notification click
        alert("Notifications clicked!");
        setNotifications(0); // Reset notifications
    };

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
        <>
            <header id="header" className="header">
                <div className="header-menu">
                    <div className="col-sm-7">
                        {/* <a
                                id="menuToggle"
                                className="menutoggle pull-left"
                                onClick={handleToggle}
                            >
                                <i className="fa fa fa-tasks"></i>
                            </a> */}
                        <div className="header-left"></div>
                    </div>

                    <div className="col-sm-5">
                        <div className="user-area dropdown float-right">
                            <a
                                href="#"
                                className="dropdown-toggle"
                                data-toggle="dropdown"
                                aria-haspopup="true"
                                aria-expanded="false"
                            >
                                <img
                                    className="user-avatar rounded-circle"
                                    src="/images/smi-logo.svg"
                                    alt="User Avatar"
                                />{" "}
                            </a>

                            <div className="user-menu dropdown-menu">
                                <a
                                    className="nav-link"
                                    href="#"
                                    onClick={logoutHandler}
                                >
                                    <i className="fa fa-power-off"></i> Logout
                                </a>
                            </div>
                        </div>

                        <div
                            className="language-select dropdown"
                            id="language-select"
                        >
                            <a
                                className="dropdown-toggle"
                                href="#"
                                data-toggle="dropdown"
                                id="language"
                                aria-haspopup="true"
                                aria-expanded="true"
                            >
                                <i className="flag-icon flag-icon-id"></i>
                            </a>
                        </div>

                        <div
                            className="dropdown float-right"
                            data-tooltip-id="tooltip-reminder"
                            style={{
                                margin: "5px 29px 0 0",
                                cursor: "pointer",
                            }}
                        >
                            <i
                                className={`fa fa-bell ${
                                    newNotification ? "jiggle-bell" : ""
                                }`}
                            ></i>

                            {newNotification && (
                                <span className="count-reminder bg-danger"></span>
                            )}
                        </div>
                    </div>
                </div>
            </header>
            <div className="breadcrumbs">
                <div className="col-sm-4">
                    <div className="page-header float-left">
                        <div className="page-title">
                            <h1>{title}</h1>
                        </div>
                    </div>
                </div>
                <div className="col-sm-8">
                    <div className="page-header float-right">
                        <div className="page-title">
                            <ol className="breadcrumb text-right">
                                <li>
                                    <a href="#">{title}</a>
                                </li>
                                {hasSecondTitle && (
                                    <li className="active">
                                        <a href="#">{secondTitle}</a>
                                    </li>
                                )}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TopNav;
