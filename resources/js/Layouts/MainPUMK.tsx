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

type MainProps = {
    children: React.ReactNode;
    title: string;
    secondTitle: string;
    hasSecondTitle?: boolean;
};

const MainPUMK: React.FC<MainProps> = ({
    children,
    title,
    secondTitle,
    hasSecondTitle = true,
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
            <InertiaHead title={`${title} - PUMK`} />

            <aside id="left-panel" className="left-panel pumk-aside">
                <nav className="navbar navbar-expand-sm navbar-default pumk-navbar">
                    <div className="navbar-header">
                        <button
                            className="navbar-toggler"
                            type="button"
                            data-toggle="collapse"
                            data-target="#main-menu"
                            aria-controls="main-menu"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <i className="fa fa-bars"></i>
                        </button>
                        <a className="navbar-brand pumk-navbar-brand" href="./">
                            <img
                                className="sider__logo hidden-lg"
                                alt="logo"
                                src="/images/smi-2.png"
                                width="48px"
                                height="48px"
                                style={{ margin: "0px 18px 16px 0px" }}
                            />{" "}
                            <h3>PUMK</h3>
                        </a>
                        <a className="navbar-brand hidden" href="./">
                            <img
                                className="sider__logo hidden-lg"
                                alt="logo"
                                src="/images/smi-logo.svg"
                                width="23px"
                                height="23px"
                                style={{ margin: "0 20px 0 18px" }}
                            />
                        </a>
                    </div>

                    <div
                        id="main-menu"
                        className="main-menu collapse navbar-collapse"
                    >
                        <ul className="nav navbar-nav">
                            <li
                                className={
                                    currentRoutes == undefined ? `active` : ""
                                }
                            >
                                <Link href="/pumk">
                                    {" "}
                                    <i className="menu-icon fa fa-dashboard"></i>
                                    Dashboard{" "}
                                </Link>
                            </li>

                            {PermissionCheck([
                                PermissionPUMK.pumkLembagaPenyaluranViewOnly.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "lembaga-penyalur"
                                            ? `active`
                                            : ""
                                    }
                                >
                                    <Link href="/pumk/lembaga-penyalur">
                                        {" "}
                                        <i className="menu-icon ti-briefcase"></i>
                                        Lembaga Penyalur{" "}
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkSektorPenyaluranViewOnly.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "sektor-penyaluran"
                                            ? `active`
                                            : ""
                                    }
                                >
                                    <Link href="/pumk/sektor-penyaluran">
                                        {" "}
                                        <i className="menu-icon ti-pie-chart"></i>
                                        Sektor Penyaluran{" "}
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkRekapPenyaluranViewOnly.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "rekap" ? `active` : ""
                                    }
                                >
                                    <Link href="/pumk/rekap">
                                        {" "}
                                        <i className="menu-icon ti-receipt"></i>
                                        Rekap Penyaluran{" "}
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkKartuAngsuranViewOnly.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "kartu-angsuran" &&
                                        currentRoutesTwo ==
                                            "kartu-angsuran-view"
                                            ? `active`
                                            : ""
                                    }
                                >
                                    <Link href="/pumk/kartu-angsuran/kartu-angsuran-view">
                                        {" "}
                                        <i className="menu-icon ti-id-badge"></i>
                                        Kartu Angsuran{" "}
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkKalkulatorEkonomiViewOnly.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "kalkulator" &&
                                        currentRoutesTwo == "simulasi"
                                            ? `active`
                                            : ""
                                    }
                                >
                                    <Link href="/pumk/kalkulator/simulasi">
                                        {" "}
                                        <i className="menu-icon ti-layout-grid3"></i>
                                        Simulasi Kalkulator
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck(
                                [
                                    PermissionPUMK.pumkAssessmentView.toString(),
                                    PermissionPUMK.pumkMemoPenyalurView.toString(),
                                    PermissionPUMK.pumkFpkkView.toString(),
                                    PermissionPUMK.pumkPerjanjianKerjasamaView.toString(),
                                    PermissionPUMK.pumkVerifikasiView.toString(),
                                    PermissionPUMK.pumkSpmPumView.toString(),
                                    PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                    PermissionPUMK.pumkMitraBinaanView.toString(),
                                    PermissionPUMK.pumkKartuAngsuranView.toString(),
                                ],
                                false,
                            ) && <h3 className="menu-title">Master Data</h3>}

                            {PermissionCheck([
                                PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "lembaga-penyalur"
                                            ? `active`
                                            : ""
                                    }
                                >
                                    <Link href="/pumk/lembaga-penyalur/masterdata">
                                        {" "}
                                        <i className="menu-icon ti-id-badge"></i>
                                        Lembaga Penyalur{" "}
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkKalkulatorEkonomiView.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "kalkulator" &&
                                        currentRoutesTwo == undefined
                                            ? `active`
                                            : ""
                                    }
                                >
                                    <Link href="/pumk/kalkulator">
                                        {" "}
                                        <i className="menu-icon ti-layout-grid3"></i>
                                        Kalkulator Ekonomi{" "}
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck(
                                [
                                    PermissionPUMK.pumkAssessmentView.toString(),
                                    PermissionPUMK.pumkMemoPenyalurView.toString(),
                                    PermissionPUMK.pumkFpkkView.toString(),
                                    PermissionPUMK.pumkPerjanjianKerjasamaView.toString(),
                                    PermissionPUMK.pumkVerifikasiView.toString(),
                                    PermissionPUMK.pumkSpmPumView.toString(),
                                ],
                                false,
                            ) && (
                                <li
                                    className={
                                        showDokument.some(
                                            (item) => item === currentRoutes,
                                        )
                                            ? `menu-item-has-children dropdown active ${
                                                  !isOpen ? "show" : ""
                                              }`
                                            : `menu-item-has-children dropdown`
                                    }
                                >
                                    <a
                                        href="#"
                                        className="dropdown-toggle"
                                        data-toggle="dropdown"
                                        aria-haspopup="true"
                                        aria-expanded={showDokument.some(
                                            (item) => item === currentRoutes,
                                        )}
                                        style={{
                                            color: showDokument.some(
                                                (item) =>
                                                    item === currentRoutes,
                                            )
                                                ? "#fff !important"
                                                : undefined,
                                        }}
                                    >
                                        {" "}
                                        <i
                                            className={
                                                showDokument.some(
                                                    (item) =>
                                                        item === currentRoutes,
                                                )
                                                    ? "menu-icon fa fa-laptop"
                                                    : "menu-icon fa fa-laptop active"
                                            }
                                        ></i>
                                        Dokumen Penyaluran
                                    </a>
                                    <ul
                                        className={
                                            showDokument.some(
                                                (item) =>
                                                    item === currentRoutes,
                                            )
                                                ? `sub-menu children dropdown-menu ${
                                                      !isOpen ? "show" : ""
                                                  }`
                                                : `sub-menu children dropdown-menu`
                                        }
                                    >
                                        {PermissionCheck([
                                            PermissionPUMK.pumkAssessmentView.toString(),
                                        ]) && (
                                            <li
                                                style={{
                                                    color:
                                                        currentRoutes ==
                                                        "assessment"
                                                            ? "#fff !important"
                                                            : undefined,
                                                }}
                                            >
                                                <i className="fa fa-puzzle-piece"></i>
                                                <Link href="/pumk/assessment">
                                                    Assessment
                                                </Link>
                                            </li>
                                        )}

                                        {PermissionCheck([
                                            PermissionPUMK.pumkMemoPenyalurView.toString(),
                                        ]) && (
                                            <li>
                                                <i className="fa fa-id-badge"></i>
                                                <Link href="/pumk/memo-penyalur">
                                                    Memo Penyaluran
                                                </Link>
                                            </li>
                                        )}

                                        {PermissionCheck([
                                            PermissionPUMK.pumkPerjanjianKerjasamaView.toString(),
                                        ]) && (
                                            <li>
                                                <i className="fa fa-bars"></i>
                                                <Link href="/pumk/pks">
                                                    PKS
                                                </Link>
                                            </li>
                                        )}

                                        {PermissionCheck([
                                            PermissionPUMK.pumkVerifikasiView.toString(),
                                        ]) && (
                                            <li>
                                                <i className="fa fa-share-square-o"></i>
                                                <Link href="/pumk/verifikasi">
                                                    Verifikasi
                                                </Link>
                                            </li>
                                        )}

                                        {PermissionCheck([
                                            PermissionPUMK.pumkFpkkView.toString(),
                                        ]) && (
                                            <li>
                                                <i className="fa fa-id-card-o"></i>
                                                <Link href="/pumk/fpkk">
                                                    FPKK
                                                </Link>
                                            </li>
                                        )}

                                        {PermissionCheck([
                                            PermissionPUMK.pumkSpmPumView.toString(),
                                        ]) && (
                                            <li>
                                                <i className="fa fa-exclamation-triangle"></i>
                                                <Link
                                                    href="/pumk/spm-pum"
                                                    style={
                                                        currentRoutes ==
                                                        "spm-pum"
                                                            ? {
                                                                  color: "#d7d9e3",
                                                              }
                                                            : {}
                                                    }
                                                >
                                                    SPM/PUM
                                                </Link>
                                            </li>
                                        )}

                                        {/*
                                            Commented by client asked
                                        <li>
                                        <i className="fa fa-spinner"></i>
                                        <Link href="/pumk/bast">BAST</Link>
                                    </li> */}
                                    </ul>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkMitraBinaanView.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "mitra-binaan"
                                            ? `active`
                                            : ""
                                    }
                                >
                                    <Link href="/pumk/mitra-binaan/">
                                        {" "}
                                        <i className="menu-icon ti-id-badge"></i>
                                        Mitra Binaan{" "}
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkKartuAngsuranView.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "kartu-angsuran"
                                            ? `active`
                                            : ""
                                    }
                                >
                                    <Link href="/pumk/kartu-angsuran/">
                                        {" "}
                                        <i className="menu-icon ti-id-badge"></i>
                                        Kartu Angsuran{" "}
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkAuditTrailView.toString(),
                            ]) && (
                                <li
                                    className={
                                        currentRoutes == "audit-trail"
                                            ? `active`
                                            : ""
                                    }
                                >
                                    <Link href="/pumk/audit-trail/">
                                        {" "}
                                        <i className="menu-icon ti-timer"></i>
                                        Audit Trail{" "}
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </div>
                </nav>
            </aside>

            <div id="right-panel" className="right-panel">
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
                                        <i className="fa fa-power-off"></i>{" "}
                                        Logout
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

                <div className="content mt-3">{children}</div>
            </div>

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
                                    className={`new-reminder ${
                                        !row.is_read ? "unread" : ""
                                    } `}
                                    key={index}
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
    );
};

export default MainPUMK;
