import React, { useEffect, useState } from "react";
import { InertiaHead, Link, usePage } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute } from "@/Enums/Route";
import Swal from "sweetalert2";
import "../../css/toast.css";
import "../../css/dropdown-header.css";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

type MainProps = {
    children: React.ReactNode;
    title: string;
    secondTitle: string;
};

const MainPUMK: React.FC<MainProps> = ({ children, title, secondTitle }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { props } = usePage(); // Destructure the props object

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    const logoutHandler = () => {
        const isOk = confirm("Are you sure to logout?");
        if (isOk) Inertia.post(EndpointRoute.Logout);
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
    }); //

    return (
        <div className={`${isOpen ? "open" : ""}`}>
            <InertiaHead title={`${title} - PUMK`} />

            <aside id="left-panel" className="left-panel">
                <nav className="navbar navbar-expand-sm navbar-default">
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
                        <a className="navbar-brand" href="./">
                            <img
                                className="sider__logo hidden-lg"
                                alt="logo"
                                src="/images/smi-logo.svg"
                                width="28px"
                                height="28px"
                                style={{ margin: "0 18px 0 18px" }}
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
                            <li className="active">
                                <Link href="/pumk">
                                    {" "}
                                    <i className="menu-icon fa fa-dashboard"></i>
                                    Dashboard{" "}
                                </Link>
                            </li>

                            {PermissionCheck([
                                PermissionPUMK.pumkLembagaPenyaluranViewOnly.toString(),
                            ]) && (
                                <li>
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
                                <li>
                                    <Link href="/pumk/sektor-penyaluran">
                                        {" "}
                                        <i className="menu-icon ti-briefcase"></i>
                                        Sektor Penyaluran{" "}
                                    </Link>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkRekapPenyaluranViewOnly.toString(),
                            ]) && (
                                <li>
                                    <Link href="/pumk/rekap">
                                        {" "}
                                        <i className="menu-icon ti-layout-grid3"></i>
                                        Rekap Penyaluran{" "}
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
                                <li>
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
                                <li>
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
                                <li className="menu-item-has-children dropdown">
                                    <a
                                        href="#"
                                        className="dropdown-toggle"
                                        data-toggle="dropdown"
                                        aria-haspopup="true"
                                        aria-expanded="false"
                                    >
                                        {" "}
                                        <i className="menu-icon fa fa-laptop"></i>
                                        Dokumen Penyalur
                                    </a>
                                    <ul className="sub-menu children dropdown-menu">
                                        {PermissionCheck([
                                            PermissionPUMK.pumkAssessmentView.toString(),
                                        ]) && (
                                            <li>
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
                                                    Memo Penyalur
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
                                                <Link href="/pumk/spm-pum">
                                                    SPM/PUM
                                                </Link>
                                            </li>
                                        )}

                                        {/* <li>
                                        <i className="fa fa-spinner"></i>
                                        <Link href="/pumk/bast">BAST</Link>
                                    </li> */}
                                    </ul>
                                </li>
                            )}

                            {PermissionCheck([
                                PermissionPUMK.pumkMitraBinaanView.toString(),
                            ]) && (
                                <li>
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
                                <li>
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
                                <li>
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
                            <a
                                id="menuToggle"
                                className="menutoggle pull-left"
                                onClick={handleToggle}
                            >
                                <i className="fa fa fa-tasks"></i>
                            </a>
                            <div className="header-left">
                                {/* <div className="dropdown for-notification">
                                    <button
                                        className="btn btn-secondary dropdown-toggle"
                                        type="button"
                                        id="notification"
                                        data-toggle="dropdown"
                                        aria-haspopup="true"
                                        aria-expanded="true"
                                    >
                                        <i className="fa fa-bell"></i>
                                        <span className="count bg-danger">
                                            5
                                        </span>
                                    </button>
                                    <div
                                        className="dropdown-menu Menu_NOtification_Wrap"
                                        x-placement="bottom-start"
                                        style={style}
                                    >
                                        <div className="notification_Header">
                                            <h6>Notifications</h6>
                                        </div>
                                        <div className="Notification_body">
                                            <div className="single_notify d-flex align-items-center">
                                                <div className="notify_thumb">
                                                    <a href="#">
                                                        <img
                                                            className="sider__logo hidden-lg"
                                                            alt="logo"
                                                            src="/images/smi-logo.svg"
                                                            width="28px"
                                                            height="28px"
                                                            style={{
                                                                margin: "0 18px 0 18px",
                                                            }}
                                                        />
                                                    </a>
                                                </div>
                                                <div className="notify_content">
                                                    <a href="#">
                                                        <h5>Cool Directory </h5>
                                                    </a>
                                                    <p>
                                                        Lorem ipsum dolor sit
                                                        amet
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div> */}
                            </div>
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
                                {/* <a
                                    className="dropdown-toggle mr-2"
                                    href="#"
                                    data-toggle="dropdown"
                                    id="language"
                                    aria-haspopup="true"
                                    aria-expanded="true"
                                >
                                    <i className="flag-icon flag-icon-ps"></i>
                                </a> */}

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
                                    <li className="active">
                                        <a href="#">{secondTitle}</a>
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="content mt-3">{children}</div>
            </div>
        </div>
    );
};

export default MainPUMK;
