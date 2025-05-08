import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React, { useState } from "react";
import MenuItem from "./MenuItem";
import { RouteActiveCheck } from "@/Utils/RouteActiveCheck";
import { RouteTJSL } from "@/Enums/TJSL/RouteTJSL";

const SidebarCustomTJSL = () => {
    const segment = window.location.pathname.split("/");
    const urlAfterTjsl = window.location.pathname.split("/tjsl/")[1] ?? "";
    const currentRoutes = segment[2];
    const currentRoutesTwo = segment[3];

    const showDokumenPenyalur = ["fsa", "survey"];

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
                            src="/images/sidebar/tjsl.png"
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
                            link="/tjsl/memo-payung"
                            isActive={RouteActiveCheck(urlAfterTjsl, [
                                "memo-payung",
                            ])}
                        />
                        <MenuItem
                            icon="ti ti-briefcase"
                            text="Proposal"
                            link="/tjsl/proposal"
                            isActive={RouteActiveCheck(urlAfterTjsl, [
                                "proposal",
                            ])}
                        />
                        <MenuItem
                            icon="ti ti-briefcase"
                            text="Lembaga Penyalur Bantuan"
                            link="/tjsl/lembaga-penyalur-bantuan"
                            isActive={RouteActiveCheck(urlAfterTjsl, [
                                "lembaga-penyalur-bantuan",
                            ])}
                        />
                        <MenuItem
                            icon="ti ti-briefcase"
                            text="Dokument Penyaluran"
                            subMenuOpen={RouteActiveCheck(
                                urlAfterTjsl,
                                showDokumenPenyalur,
                            )}
                            submenuItems={[
                                {
                                    text: "FSA",
                                    link: "",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "fsa",
                                    ]),
                                    havePermission: PermissionCheck([
                                        PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                    ]),
                                },
                                {
                                    text: "Survey",
                                    link: "#",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "survey",
                                    ]),
                                    havePermission: PermissionCheck([
                                        PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                    ]),
                                },
                            ]}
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
