import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { Link } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";
import MenuItem from "./MenuItem";

const SidebarCustom = () => {
    const segment = window.location.pathname.split("/");
    const currentRoutes = segment[2];

    const currentRoutesTwo = segment[3];
    const showMasterDataFirstRoute = [
        "lembaga-penyalur",
        "kalkulator",
        "mitra-binaan",
        "kartu-angsuran",
        "audit-trail",
    ];
    const showMasterDataSecondRoute = ["masterdata", undefined];
    const showDokumenPenyalur = [
        "assessment",
        "memo-penyalur",
        "pks",
        "verifikasi",
        "fpkk",
        "spm-pum",
    ];
    const [isOpen, setIsOpen] = useState(false);
    const [activeItem, setActiveItem] = useState("");
    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    const [openDropdowns, setOpenDropdowns] = useState({
        masterData: false,
        dokumenPenyalur: false,
    });

    const [selectedItem, setSelectedItem] = useState(null);

    const toggleDropdown = (key) => {
        setOpenDropdowns((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    return (
        <>
            <aside className="left-panel pumk-aside">
                {/* <div className="overlay"></div> */}
                <div className="logo">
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
                </div>
                <nav>
                    <ul className="menu">
                        <MenuItem
                            icon="ti ti-pie-chart"
                            text="Dashboard"
                            link="/pumk"
                            isActive={currentRoutes == undefined}
                        />
                        {PermissionCheck([
                            PermissionPUMK.pumkLembagaPenyaluranViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="ti ti-briefcase"
                                text="Lembaga Penyalur"
                                link="/pumk/lembaga-penyalur"
                                isActive={
                                    currentRoutes == "lembaga-penyalur" &&
                                    currentRoutesTwo == undefined
                                }
                            />
                        )}
                        {PermissionCheck([
                            PermissionPUMK.pumkSektorPenyaluranViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="ti ti-folder"
                                text="Sektor Penyaluran"
                                link="/pumk/sektor-penyaluran"
                                isActive={currentRoutes == "sektor-penyaluran"}
                            />
                        )}
                        {PermissionCheck([
                            PermissionPUMK.pumkRekapPenyaluranViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="ti ti-layout-accordion-merged"
                                text="Rekap Penyaluran"
                                link="/pumk/rekap"
                                isActive={currentRoutes == "rekap"}
                            />
                        )}
                        {PermissionCheck([
                            PermissionPUMK.pumkKartuAngsuranViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="ti ti-comment-alt"
                                text="Kartu Angsuran"
                                link="/pumk/kartu-angsuran/kartu-angsuran-view"
                                isActive={
                                    currentRoutes == "kartu-angsuran" &&
                                    currentRoutesTwo == "kartu-angsuran-view"
                                }
                            />
                        )}
                        {PermissionCheck([
                            PermissionPUMK.pumkKalkulatorEkonomiViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="ti ti-layout-grid3"
                                text="Simulasi Kalkulator"
                                link="/pumk/kalkulator/simulasi"
                                isActive={
                                    currentRoutes == "kalkulator" &&
                                    currentRoutesTwo == "simulasi"
                                }
                            />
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
                            <MenuItem
                                icon="ti ti-view-list-alt"
                                text="Master Data"
                                subMenuOpen={
                                    (showMasterDataFirstRoute.includes(
                                        currentRoutes,
                                    ) &&
                                        showMasterDataSecondRoute.includes(
                                            currentRoutesTwo,
                                        )) ||
                                    showDokumenPenyalur.includes(currentRoutes)
                                }
                                submenuItems={[
                                    {
                                        text: "Lembaga Penyalur",
                                        link: "/pumk/lembaga-penyalur/masterdata",
                                        isActive:
                                            currentRoutes ==
                                                "lembaga-penyalur" &&
                                            currentRoutesTwo == "masterdata",
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Kalkulator Ekonomi",
                                        link: "/pumk/kalkulator",
                                        isActive:
                                            currentRoutes == "kalkulator" &&
                                            currentRoutesTwo == undefined,
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkKalkulatorEkonomiView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Dokumen Penyalur",
                                        subMenuOpen:
                                            showDokumenPenyalur.includes(
                                                currentRoutes,
                                            ),
                                        submenuItems: [
                                            {
                                                text: "Assessment",
                                                link: "/pumk/assessment",
                                                isActive:
                                                    currentRoutes ==
                                                        "assessment" &&
                                                    currentRoutesTwo ==
                                                        undefined,
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkAssessmentView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "Memo Penyalur",
                                                link: "/pumk/memo-penyalur",
                                                isActive:
                                                    currentRoutes ==
                                                        "memo-penyalur" &&
                                                    currentRoutesTwo ==
                                                        undefined,
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkMemoPenyalurView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "PKS",
                                                link: "/pumk/pks",
                                                isActive:
                                                    currentRoutes == "pks" &&
                                                    currentRoutesTwo ==
                                                        undefined,
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkPerjanjianKerjasamaView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "Verifikasi",
                                                link: "/pumk/verifikasi",
                                                isActive:
                                                    currentRoutes ==
                                                        "verifikasi" &&
                                                    currentRoutesTwo ==
                                                        undefined,
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkVerifikasiView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "FPKK",
                                                link: "/pumk/fpkk",
                                                isActive:
                                                    currentRoutes == "fpkk" &&
                                                    currentRoutesTwo ==
                                                        undefined,
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkFpkkView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "SPM/PUM",
                                                link: "/pumk/spm-pum",
                                                isActive:
                                                    currentRoutes ==
                                                        "spm-pum" &&
                                                    currentRoutesTwo ==
                                                        undefined,
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkSpmPumView.toString(),
                                                    ],
                                                ),
                                            },
                                        ],
                                        havePermission: PermissionCheck(
                                            [
                                                PermissionPUMK.pumkAssessmentView.toString(),
                                                PermissionPUMK.pumkMemoPenyalurView.toString(),
                                                PermissionPUMK.pumkFpkkView.toString(),
                                                PermissionPUMK.pumkPerjanjianKerjasamaView.toString(),
                                                PermissionPUMK.pumkVerifikasiView.toString(),
                                                PermissionPUMK.pumkSpmPumView.toString(),
                                            ],
                                            false,
                                        ),
                                    },
                                    {
                                        text: "Mitra Binaan",
                                        link: "/pumk/mitra-binaan",
                                        isActive:
                                            currentRoutes == "mitra-binaan" &&
                                            currentRoutesTwo == undefined,
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkMitraBinaanView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Kartu Angsuran",
                                        link: "/pumk/kartu-angsuran",
                                        isActive:
                                            currentRoutes == "kartu-angsuran" &&
                                            currentRoutesTwo == undefined,
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkKartuAngsuranView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Audit Trail",
                                        link: "/pumk/audit-trail",
                                        isActive:
                                            currentRoutes == "audit-trail" &&
                                            currentRoutesTwo == undefined,
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkAuditTrailView.toString(),
                                        ]),
                                    },
                                ]}
                            />
                        )}
                    </ul>
                </nav>
            </aside>
        </>
    );
};

export default SidebarCustom;
