import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React, { useState } from "react";
import MenuItem from "./MenuItem";
import { RouteActiveCheck } from "@/Utils/RouteActiveCheck";

const SidebarCustomTJSL = () => {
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
                            link="/tjsl"
                            isActive={currentRoutes == undefined}
                        />
                        <MenuItem
                            icon="ti ti-briefcase"
                            text="Memo Payung"
                            link="#"
                            isActive={RouteActiveCheck(
                                urlAfterPumk,
                                ["lembaga-penyalur", "lembaga-penyalur/detail"],
                                activeLembagaPenyalurMaster,
                            )}
                        />
                        <MenuItem
                            icon="ti ti-briefcase"
                            text="Proposal"
                            link="#"
                            isActive={RouteActiveCheck(
                                urlAfterPumk,
                                ["lembaga-penyalur", "lembaga-penyalur/detail"],
                                activeLembagaPenyalurMaster,
                            )}
                        />
                        <MenuItem
                            icon="ti ti-briefcase"
                            text="Dokument Penyaluran"
                            submenuItems={[
                                {
                                    text: "FSA",
                                    link: "",
                                    isActive: RouteActiveCheck(
                                        urlAfterPumk,
                                        activeLembagaPenyalurMaster,
                                    ),
                                    havePermission: PermissionCheck([
                                        PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                    ]),
                                },
                                {
                                    text: "Survey",
                                    link: "#",
                                    isActive: RouteActiveCheck(
                                        urlAfterPumk,
                                        activeLembagaPenyalurMaster,
                                    ),
                                    havePermission: PermissionCheck([
                                        PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                    ]),
                                },
                            ]}
                            isActive={RouteActiveCheck(
                                urlAfterPumk,
                                ["lembaga-penyalur", "lembaga-penyalur/detail"],
                                activeLembagaPenyalurMaster,
                            )}
                        />
                        <MenuItem
                            icon="ti ti-user"
                            text="User Management"
                            link="/tjsl"
                            isActive={false}
                        />
                    </ul>
                </nav>
            </aside>
        </>
    );
};

export default SidebarCustomTJSL;
