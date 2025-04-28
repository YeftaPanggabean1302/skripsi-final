import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React, { useState } from "react";
import MenuItem from "./MenuItem";
import { RouteActiveCheck } from "@/Utils/RouteActiveCheck";
import { RoutePUMK } from "@/Enums/RoutePUMK";

const SidebarCustom = () => {
    const segment = window.location.pathname.split("/");
    const urlAfterPumk = window.location.pathname.split("/pumk/")[1] ?? "";
    const currentRoutes = segment[2];
    const currentRoutesTwo = segment[3];

    const showMasterData = [
        "lembaga-penyalur/masterdata",
        "lembaga-penyalur/create",
        "lembaga-penyalur/edit",
        "lembaga-penyalur/masterdata/detail",
        "kalkulator",
        "kalkulator/create",
        "kalkulator/detail",
        "kalkulator/edit",
        "kalkulator/simulasi/lembaga-penyalur",
        "mitra-binaan",
        "mitra-binaan/create",
        "mitra-binaan/detail",
        "mitra-binaan/edit",
        "kartu-angsuran",
        "kartu-angsuran/create",
        "kartu-angsuran/detail",
        "kartu-angsuran/edit",
        "covenant",
        "covenant/create",
        "covenant/detail",
        "covenant/edit",
        "audit-trail",
        "assessment",
        "memo-penyalur",
        "pks",
        "verifikasi",
        "fpkk",
        "spm-pum",
        "notifikasi",
    ];

    const activeLembagaPenyalurMaster = [
        "lembaga-penyalur/masterdata",
        "lembaga-penyalur/create",
        "lembaga-penyalur/edit",
        "lembaga-penyalur/masterdata/detail",
    ];

    const activeKalkulatorMaster = [
        "kalkulator",
        "kalkulator/create",
        "kalkulator/detail",
        "kalkulator/edit",
        "kalkulator/simulasi/lembaga-penyalur",
    ];

    const activeMitraBinaanMaster = [
        "mitra-binaan",
        "mitra-binaan/create",
        "mitra-binaan/detail",
        "mitra-binaan/edit",
    ];

    const activeKartuAngsuranMaster = [
        "kartu-angsuran",
        "kartu-angsuran/create",
        "kartu-angsuran/detail",
        "kartu-angsuran/edit",
    ];

    const activeCovenantMaster = [
        "covenant",
        "covenant/create",
        "covenant/detail",
        "covenant/edit",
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
                        href={RoutePUMK.Dashboard}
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
                                isActive={RouteActiveCheck(
                                    urlAfterPumk,
                                    [
                                        "lembaga-penyalur",
                                        "lembaga-penyalur/detail",
                                    ],
                                    activeLembagaPenyalurMaster,
                                )}
                            />
                        )}
                        {PermissionCheck([
                            PermissionPUMK.pumkSektorPenyaluranViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="ti ti-folder"
                                text="Sektor Penyaluran"
                                link="/pumk/sektor-penyaluran"
                                isActive={RouteActiveCheck(urlAfterPumk, [
                                    "sektor-penyaluran",
                                ])}
                            />
                        )}
                        {PermissionCheck([
                            PermissionPUMK.pumkRekapPenyaluranViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="ti ti-layout-accordion-merged"
                                text="Rekap Penyaluran"
                                link="/pumk/rekap"
                                isActive={RouteActiveCheck(urlAfterPumk, [
                                    "rekap",
                                ])}
                            />
                        )}
                        {PermissionCheck([
                            PermissionPUMK.pumkKartuAngsuranViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="ti ti-comment-alt"
                                text="Kartu Angsuran"
                                link="/pumk/kartu-angsuran/kartu-angsuran-view"
                                isActive={RouteActiveCheck(urlAfterPumk, [
                                    "kartu-angsuran/kartu-angsuran-view",
                                ])}
                            />
                        )}
                        {PermissionCheck([
                            PermissionPUMK.pumkKalkulatorEkonomiViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="ti ti-layout-grid3"
                                text="Simulasi Kalkulator"
                                link="/pumk/kalkulator/simulasi"
                                isActive={RouteActiveCheck(
                                    urlAfterPumk,
                                    ["kalkulator/simulasi"],
                                    ["kalkulator/simulasi/lembaga-penyalur"],
                                )}
                            />
                        )}
                        {PermissionCheck([
                            PermissionPUMK.pumkCovenantViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                icon="fa fa-file-text-o"
                                text="Covenant"
                                link="/pumk/covenant"
                                isActive={RouteActiveCheck(urlAfterPumk, [
                                    "covenant",
                                ])}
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
                                PermissionPUMK.pumkCovenantView.toString(),
                                PermissionPUMK.pumkNotifikasiView.toString(),
                                PermissionPUMK.pumkKalkulatorEkonomiView.toString(),
                                PermissionPUMK.pumkAuditTrailView.toString(),
                            ],
                            false,
                        ) && (
                            <MenuItem
                                icon="ti ti-view-list-alt"
                                text="Master Data"
                                subMenuOpen={RouteActiveCheck(
                                    urlAfterPumk,
                                    showMasterData,
                                    [
                                        "lembaga-penyalur",
                                        "kartu-angsuran/kartu-angsuran-view",
                                        "kalkulator/simulasi",
                                    ],
                                    true,
                                )}
                                submenuItems={[
                                    {
                                        text: "Lembaga Penyalur",
                                        link: "/pumk/lembaga-penyalur/masterdata",
                                        isActive: RouteActiveCheck(
                                            urlAfterPumk,
                                            activeLembagaPenyalurMaster,
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Dokumen Penyaluran",
                                        subMenuOpen:
                                            showDokumenPenyalur.includes(
                                                currentRoutes,
                                            ),
                                        submenuItems: [
                                            {
                                                text: "Assessment",
                                                link: "/pumk/assessment",
                                                isActive: RouteActiveCheck(
                                                    urlAfterPumk,
                                                    ["assessment"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkAssessmentView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "Memo Penyaluran",
                                                link: "/pumk/memo-penyalur",
                                                isActive: RouteActiveCheck(
                                                    urlAfterPumk,
                                                    ["memo-penyalur"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkMemoPenyalurView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "PKS",
                                                link: "/pumk/pks",
                                                isActive: RouteActiveCheck(
                                                    urlAfterPumk,
                                                    ["pks"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkPerjanjianKerjasamaView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "Verifikasi",
                                                link: "/pumk/verifikasi",
                                                isActive: RouteActiveCheck(
                                                    urlAfterPumk,
                                                    ["verifikasi"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkVerifikasiView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "FPKK",
                                                link: "/pumk/fpkk",
                                                isActive: RouteActiveCheck(
                                                    urlAfterPumk,
                                                    ["fpkk"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionPUMK.pumkFpkkView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "SPM/PUM",
                                                link: "/pumk/spm-pum",
                                                isActive: RouteActiveCheck(
                                                    urlAfterPumk,
                                                    ["spm-pum"],
                                                ),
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
                                        isActive: RouteActiveCheck(
                                            urlAfterPumk,
                                            activeMitraBinaanMaster,
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkMitraBinaanView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Kartu Angsuran",
                                        link: "/pumk/kartu-angsuran",
                                        isActive: RouteActiveCheck(
                                            urlAfterPumk,
                                            activeKartuAngsuranMaster,
                                            [
                                                "kartu-angsuran/kartu-angsuran-view",
                                            ],
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkKartuAngsuranView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Covenant",
                                        link: "/pumk/covenant",
                                        isActive: RouteActiveCheck(
                                            urlAfterPumk,
                                            activeCovenantMaster,
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkCovenantView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Kalkulator Ekonomi",
                                        link: "/pumk/kalkulator",
                                        isActive: RouteActiveCheck(
                                            urlAfterPumk,
                                            activeKalkulatorMaster,
                                            ["kalkulator/simulasi"],
                                            true,
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkKalkulatorEkonomiView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Notifikasi",
                                        link: "/pumk/notifikasi",
                                        isActive: currentRoutes == "notifikasi",
                                        havePermission: PermissionCheck([
                                            PermissionPUMK.pumkNotifikasiView.toString(),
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
