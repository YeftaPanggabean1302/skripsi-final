import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { usePage } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute } from "@/Enums/Route";
import Axios from "axios";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { Tooltip } from "react-tooltip";

const TopNavTJSL = ({
    header = "",
    title,
    secondTitle = "",
    hasSecondTitle = false,
    titleLinks = [],
}) => {
    const { props } = usePage(); // Destructure the props object
    const [user, setUser] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState(3); // Example notification count
    const [newNotification, setnewNotification] = useState(false);
    const [reminderList, setReminderList] = useState([]);

    const fetchUser = async () => {
        try {
            const response = await Axios.get(EndPointRoutePumk.GetUser, {
                withCredentials: true,
            });
            setUser(response.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    const handleNotificationClick = () => {
        // Logic to handle notification click
        alert("Notifications clicked!");
        setNotifications(0); // Reset notifications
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

    // Mark a single reminder as read and optionally navigate to a URL (either clicked anchor or reminder.url)
    const handleReminderClick = (e: any, reminder: any) => {
        // Prevent parent handlers / tooltip side effects
        e.stopPropagation();

        // Determine if user clicked an anchor inside the message; prefer that href if present
        let anchor = null;
        try {
            anchor = (e.target as HTMLElement).closest(
                "a",
            ) as HTMLAnchorElement | null;
        } catch (err) {
            anchor = null;
        }
        const href = anchor?.getAttribute("href") ?? reminder?.url ?? null;

        // If already read, we still may navigate
        if (!reminder.is_read) {
            // Update the reminder in state
            const updatedReminderList = reminderList.map((r) =>
                r.id === reminder.id ? { ...r, is_read: true } : r,
            );
            setReminderList(updatedReminderList);

            // Update localStorage for readNotifications (avoid duplicates)
            const readNotifications =
                JSON.parse(localStorage.getItem("readNotifications") || "[]") ||
                [];
            if (!readNotifications.includes(reminder.id)) {
                readNotifications.push(reminder.id);
                localStorage.setItem(
                    "readNotifications",
                    JSON.stringify(readNotifications),
                );
            }

            // Update global new-notification flag
            const anyUnread = updatedReminderList.some((r) => !r.is_read);
            setnewNotification(anyUnread);
        }

        // Navigate if there's a href or reminder.url
        if (href) {
            // Use a simple navigation to support both internal/external links
            window.location.href = href;
        }
    };

    useEffect(() => {
        // If there's a success message, show a success toast
        if (props?.success) {
            Toast.fire({
                icon: "success", // Icon type: success
                title: String(props.success),
            });
        }

        // If there's an error message, show an error toast
        if (props?.error) {
            Toast.fire({
                icon: "error", // Icon type: error
                title: String(props.error),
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
                <div className="header-menu row align-items-center">
                    <div className="col-sm-7">
                        <div className="row d-flex">
                            <div className="col-12 title fs-5 fw-bold">
                                {header}
                            </div>
                            <div className="col-12 fs-9 breadcrumb-custom">
                                {hasSecondTitle ? (
                                    <>
                                        <a href={titleLinks[0] ?? `#`}>
                                            {title}
                                        </a>
                                        {Array.isArray(secondTitle) ? (
                                            secondTitle.map((title, index) => (
                                                <React.Fragment key={index}>
                                                    {" / "}
                                                    {index ===
                                                    secondTitle.length - 1 ? (
                                                        <span
                                                            key={index}
                                                            className="active"
                                                        >
                                                            {title}
                                                        </span>
                                                    ) : (
                                                        <a
                                                            href={
                                                                titleLinks[
                                                                    index + 1
                                                                ] ?? `#`
                                                            }
                                                        >
                                                            {title}
                                                        </a>
                                                    )}
                                                </React.Fragment>
                                            ))
                                        ) : (
                                            <>
                                                {" / "}
                                                <span className="active">
                                                    {secondTitle}
                                                </span>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <span className="active">{title}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="col-sm-5 d-flex justify-content-end align-items-center">
                        <div
                            className="dropdown"
                            data-tooltip-id="tooltip-reminder"
                            style={{
                                margin: "5px 29px 0 0",
                                cursor: "pointer",
                            }}
                        >
                            <i
                                className={`fa fa-bell fs-5 title ${
                                    newNotification ? "jiggle-bell" : ""
                                }`}
                            ></i>

                            {newNotification && (
                                <span className="count-reminder bg-danger"></span>
                            )}
                            <Tooltip
                                arrowColor="transparent"
                                opacity={1}
                                id="tooltip-reminder"
                                place="bottom-start"
                                openOnClick={true}
                                clickable={true}
                                style={{
                                    padding: "0px",
                                    borderRadius: "10px",
                                    backgroundColor: "#fffff !important",
                                    zIndex: "10",
                                }}
                                render={({ activeAnchor }) => (
                                    <div className="notification-container">
                                        <div className="mark-all-read d-flex justify-content-between">
                                            <span>Notification</span>
                                            <span
                                                onClick={ReadAllReminder}
                                                style={{ cursor: "pointer" }}
                                            >
                                                Tandai semua telah di baca{" "}
                                                <i
                                                    className="fa fa-check-circle-o fa-lg"
                                                    aria-hidden="true"
                                                ></i>
                                            </span>
                                        </div>

                                        {reminderList.length === 0 ? (
                                            <div className="no-reminder align-self-center">
                                                <span>No reminder</span>
                                            </div>
                                        ) : (
                                            reminderList.map((row, index) => (
                                                <div
                                                    className={`new-reminder fs-8 ${
                                                        !row.is_read
                                                            ? "unread"
                                                            : ""
                                                    } `}
                                                    key={row.id}
                                                    onClick={(e) =>
                                                        handleReminderClick(
                                                            e,
                                                            row,
                                                        )
                                                    }
                                                    style={{
                                                        cursor: "pointer",
                                                    }}
                                                >
                                                    <div className="notification">
                                                        <div className="images-accounts">
                                                            <img
                                                                className="user-avatar rounded-circle"
                                                                src="/images/smi-logo.svg"
                                                                alt="User Avatar"
                                                                style={{
                                                                    width: "75%",
                                                                    boxShadow:
                                                                        "0 8px 10px rgba(0, 0, 0, 0.1)",
                                                                }}
                                                            />{" "}
                                                            {!row.is_read && (
                                                                <span className="bubble-unread"></span>
                                                            )}
                                                        </div>
                                                        <div
                                                            className="message"
                                                            dangerouslySetInnerHTML={{
                                                                __html: row.messages,
                                                            }}
                                                        ></div>
                                                    </div>
                                                    <div
                                                        className="time"
                                                        dangerouslySetInnerHTML={{
                                                            __html: row.time,
                                                        }}
                                                    ></div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                )}
                            />
                        </div>
                        <div className="user-area dropdown">
                            <a
                                href="#"
                                className="dropdown-toggle"
                                data-toggle="dropdown"
                                aria-haspopup="true"
                                aria-expanded="false"
                            >
                                <div className="d-flex align-items-center">
                                    <div className="user-image">
                                        <img
                                            className="user-avatar rounded-circle"
                                            src="/images/smi-logo.svg"
                                            alt="User Avatar"
                                        />{" "}
                                    </div>
                                    {user && (
                                        <div className="user-profile">
                                            <div className="user-name">
                                                {user && user.name}
                                            </div>
                                            <div className="user-role">
                                                {user.role && user.role.name}
                                            </div>
                                        </div>
                                    )}
                                    <i
                                        className={`ti ti-angle-down icon caret align-right fs-9 fw-bold`}
                                    ></i>
                                </div>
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
                    </div>
                </div>
            </header>
            <div className="background-container">
                <div className="colored-div"></div>
                <div className="image-container">
                    <img
                        src="/images/background-main.png"
                        alt="Background Main"
                    />
                </div>
            </div>
        </>
    );
};

export default TopNavTJSL;
