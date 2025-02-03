import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { Link } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";

const Sidebar = () => {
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
    const [isOpen, setIsOpen] = useState(false);
    const handleToggle = () => {
        setIsOpen(!isOpen);
    };
    return (
        <>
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
                        <a
                            className="navbar-brand pumk-navbar-brand d-flex align-items-end"
                            href="./"
                        >
                            <img
                                className="sider__logo hidden-lg mx-1"
                                alt="logo"
                                src="/images/sidebar/smi-logo-white.png"
                                style={{ width: "80px" }}
                            />{" "}
                            <img
                                className="sider__logo hidden-lg mx-1"
                                alt="logo"
                                src="/images/sidebar/pumk.png"
                                style={{
                                    margin: "0px 18px 16px 0px",
                                    height: "20px",
                                }}
                            />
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
                                <Link href="/pumk" className="d-flex">
                                    {" "}
                                    <i className="menu-icon ti-pie-chart fw-bold"></i>
                                    <div className="fw-bold">Dashboard </div>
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
                                    <Link
                                        href="/pumk/lembaga-penyalur"
                                        className="d-flex"
                                    >
                                        {" "}
                                        <i className="menu-icon ti-briefcase fw-bold"></i>
                                        <div className="fw-bold">
                                            Lembaga Penyalur{" "}
                                        </div>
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
                                    <Link
                                        href="/pumk/sektor-penyaluran"
                                        className="d-flex"
                                    >
                                        {" "}
                                        <i className="menu-icon ti-pie-chart fw-bold"></i>
                                        <div className="fw-bold">
                                            Sektor Penyaluran{" "}
                                        </div>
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
                                    <Link href="/pumk/rekap" className="d-flex">
                                        {" "}
                                        <i className="menu-icon ti-receipt fw-bold"></i>
                                        <div className="fw-bold">
                                            Rekap Penyaluran{" "}
                                        </div>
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
                                    <Link
                                        href="/pumk/kartu-angsuran/kartu-angsuran-view"
                                        className="d-flex"
                                    >
                                        {" "}
                                        <i className="menu-icon ti-id-badge fw-bold"></i>
                                        <div className="fw-bold">
                                            Kartu Angsuran{" "}
                                        </div>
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
                                    <Link
                                        href="/pumk/kalkulator/simulasi"
                                        className="d-flex"
                                    >
                                        {" "}
                                        <i className="menu-icon ti-layout-grid3 fw-bold"></i>
                                        <div className="fw-bold">
                                            Simulasi Kalkulator
                                        </div>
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
                                        className="dropdown-toggle d-flex"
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
                                        <div className="fw-bold">
                                            Master Data
                                        </div>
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
                                            PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                        ]) && (
                                            <li>
                                                <Link
                                                    href="/pumk/lembaga-penyalur/masterdata"
                                                    className="d-flex"
                                                >
                                                    {" "}
                                                    <div className="fw-bold">
                                                        Lembaga Penyalur{" "}
                                                    </div>
                                                </Link>
                                            </li>
                                        )}

                                        {PermissionCheck([
                                            PermissionPUMK.pumkKalkulatorEkonomiView.toString(),
                                        ]) && (
                                            <li>
                                                <Link
                                                    href="/pumk/kalkulator"
                                                    className="d-flex"
                                                >
                                                    {" "}
                                                    <div className="fw-bold">
                                                        Kalkulator Ekonomi{" "}
                                                    </div>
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
                                                        (item) =>
                                                            item ===
                                                            currentRoutes,
                                                    )
                                                        ? `menu-item-has-children dropdown active ${
                                                              !isOpen
                                                                  ? "show"
                                                                  : ""
                                                          }`
                                                        : `menu-item-has-children dropdown`
                                                }
                                            >
                                                <a
                                                    href="#"
                                                    className="dropdown-toggle d-flex"
                                                    data-toggle="dropdown"
                                                    aria-haspopup="true"
                                                    aria-expanded={showDokument.some(
                                                        (item) =>
                                                            item ===
                                                            currentRoutes,
                                                    )}
                                                    style={{
                                                        color: showDokument.some(
                                                            (item) =>
                                                                item ===
                                                                currentRoutes,
                                                        )
                                                            ? "#fff !important"
                                                            : undefined,
                                                    }}
                                                >
                                                    {" "}
                                                    <div className="fw-bold">
                                                        Dokumen Penyaluran
                                                    </div>
                                                </a>
                                                <ul
                                                    className={
                                                        showDokument.some(
                                                            (item) =>
                                                                item ===
                                                                currentRoutes,
                                                        )
                                                            ? `sub-menu children dropdown-menu ${
                                                                  !isOpen
                                                                      ? "show"
                                                                      : ""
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
                                                            <Link href="/pumk/assessment">
                                                                <div className="fw-bold">
                                                                    Assessment
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )}

                                                    {PermissionCheck([
                                                        PermissionPUMK.pumkMemoPenyalurView.toString(),
                                                    ]) && (
                                                        <li>
                                                            <Link href="/pumk/memo-penyalur">
                                                                <div className="fw-bold">
                                                                    Memo
                                                                    Penyaluran
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )}

                                                    {PermissionCheck([
                                                        PermissionPUMK.pumkPerjanjianKerjasamaView.toString(),
                                                    ]) && (
                                                        <li>
                                                            <Link href="/pumk/pks">
                                                                <div className="fw-bold">
                                                                    PKS
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )}

                                                    {PermissionCheck([
                                                        PermissionPUMK.pumkVerifikasiView.toString(),
                                                    ]) && (
                                                        <li>
                                                            <Link href="/pumk/verifikasi">
                                                                <div className="fw-bold">
                                                                    Verifikasi
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )}

                                                    {PermissionCheck([
                                                        PermissionPUMK.pumkFpkkView.toString(),
                                                    ]) && (
                                                        <li>
                                                            <Link href="/pumk/fpkk">
                                                                <div className="fw-bold">
                                                                    FPKK
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )}

                                                    {PermissionCheck([
                                                        PermissionPUMK.pumkSpmPumView.toString(),
                                                    ]) && (
                                                        <li>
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
                                                                <div className="fw-bold">
                                                                    SPM/PUM
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )}

                                                    {PermissionCheck([
                                                        PermissionPUMK.pumkMitraBinaanView.toString(),
                                                    ]) && (
                                                        <li
                                                            className={
                                                                currentRoutes ==
                                                                "mitra-binaan"
                                                                    ? `active`
                                                                    : ""
                                                            }
                                                        >
                                                            <Link
                                                                href="/pumk/mitra-binaan/"
                                                                className="d-flex"
                                                            >
                                                                {" "}
                                                                <div className="fw-bold">
                                                                    Mitra Binaan{" "}
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )}

                                                    {PermissionCheck([
                                                        PermissionPUMK.pumkKartuAngsuranView.toString(),
                                                    ]) && (
                                                        <li
                                                            className={
                                                                currentRoutes ==
                                                                "kartu-angsuran"
                                                                    ? `active`
                                                                    : ""
                                                            }
                                                        >
                                                            <Link
                                                                href="/pumk/kartu-angsuran/"
                                                                className="d-flex"
                                                            >
                                                                {" "}
                                                                <div className="fw-bold">
                                                                    Kartu
                                                                    Angsuran{" "}
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )}

                                                    {PermissionCheck([
                                                        PermissionPUMK.pumkAuditTrailView.toString(),
                                                    ]) && (
                                                        <li
                                                            className={
                                                                currentRoutes ==
                                                                "audit-trail"
                                                                    ? `active`
                                                                    : ""
                                                            }
                                                        >
                                                            <Link
                                                                href="/pumk/audit-trail/"
                                                                className="d-flex"
                                                            >
                                                                {" "}
                                                                <div className="fw-bold">
                                                                    Audit Trail{" "}
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )}
                                                </ul>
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
                        </ul>
                    </div>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
