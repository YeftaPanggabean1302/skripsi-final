import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React, { useState } from "react";
import MenuItem from "./MenuItem";
import { RouteActiveCheck } from "@/Utils/RouteActiveCheck";
import { RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const SidebarCustomTJSL = () => {
    const segment = window.location.pathname.split("/");
    const urlAfterTjsl = window.location.pathname.split("/tjsl/")[1] ?? "";
    const currentRoutes = segment[2];
    const currentRoutesTwo = segment[3];

    const showMasterData = [
        "lembaga-penerima-bantuan",
        "stakeholder",
        "memo-payung",
        "memo-penyaluran",
        "proposal",
        "fsa",
        "survei",
        "assessment",
        "surat-pernyataan",
        "pks",
        "fpkk",
        "smp-pum",
        "bast",
        "setting-parameter",
    ];

    const showDokumenPenyalur = [
        "fsa",
        "survei",
        "assessment",
        "surat-pernyataan",
        "pks",
        "fpkk",
        "smp-pum",
        "bast",
    ];

    const showSettingParameter = [
        "partai",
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
                            text="Lembaga Penerima Bantuan"
                            link="/tjsl/lembaga-penerima-bantuan/view"
                            isActive={RouteActiveCheck(
                                urlAfterTjsl,
                                [
                                    "lembaga-penerima-bantuan/view",
                                    "lembaga-penerima-bantuan/detail/view",
                                ],
                                ["lembaga-penerima-bantuan"],
                                true,
                            )}
                        />
                        <MenuItem
                            icon="ti ti-view-list-alt"
                            text="Master Data"
                            subMenuOpen={RouteActiveCheck(
                                urlAfterTjsl,
                                showMasterData,
                            )}
                            submenuItems={[
                                {
                                    text: "Lembaga Penerima Bantuan",
                                    link: "/tjsl/lembaga-penerima-bantuan",
                                    isActive: RouteActiveCheck(
                                        urlAfterTjsl,
                                        ["lembaga-penerima-bantuan"],
                                        [
                                            "lembaga-penerima-bantuan/view",
                                            "lembaga-penerima-bantuan/detail/view",
                                        ],
                                    ),
                                    havePermission: true, // PermissionCheck([
                                    //     PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                    // ]),
                                },
                                {
                                    text: "Stakeholder",
                                    link: "/tjsl/stakeholder",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "stakeholder",
                                    ]),
                                    havePermission: true, // PermissionCheck([
                                    //     PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                    // ]),
                                },
                                {
                                    text: "Memo Payung",
                                    link: "/tjsl/memo-payung",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "memo-payung",
                                    ]),
                                    havePermission: true, // PermissionCheck([
                                    //     PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                    // ]),
                                },
                                {
                                    text: "Memo Penyaluran",
                                    link: "/tjsl/memo-penyaluran",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "memo-penyaluran",
                                    ]),
                                    havePermission: true, // PermissionCheck([
                                    //     PermissionPUMK.pumkLembagaPenyaluranView.toString(),
                                    // ]),
                                },
                                {
                                    text: "Proposal",
                                    link: "/tjsl/proposal",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "proposal",
                                    ]),
                                    havePermission: PermissionCheck([
                                        PermissionTJSL.tjslProposalView.toString(),
                                    ]),
                                },
                                {
                                    text: "Proposal",
                                    link: "/tjsl/proposal/view",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "proposal",
                                    ]),
                                    havePermission: PermissionCheck([
                                        PermissionTJSL.tjslProposalViewOnly.toString(),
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
                                            text: "FSA",
                                            link: "/tjsl/fsa",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["fsa"],
                                            ),
                                            havePermission: true,
                                            // havePermission: PermissionCheck([
                                            //     PermissionPUMK.pumkAssessmentView.toString(),
                                            // ]),
                                        },
                                        {
                                            text: "Survei",
                                            link: "/tjsl/survei",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["survei"],
                                            ),
                                            havePermission: true,
                                            // havePermission: PermissionCheck([
                                            //     PermissionPUMK.pumkAssessmentView.toString(),
                                            // ]),
                                        },
                                        {
                                            text: "Assessment",
                                            link: "/tjsl/assessment",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["assessment"],
                                            ),
                                            havePermission: true,
                                            // havePermission: PermissionCheck([
                                            //     PermissionPUMK.pumkAssessmentView.toString(),
                                            // ]),
                                        },
                                        {
                                            text: "Surat Pernyataan",
                                            link: "/tjsl/surat-pernyataan",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["surat-pernyataan"],
                                            ),
                                            havePermission: true,
                                            // havePermission: PermissionCheck([
                                            //     PermissionPUMK.pumkMemoPenyalurView.toString(),
                                            // ]),
                                        },
                                        {
                                            text: "PKS",
                                            link: "/tjsl/pks",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["pks"],
                                            ),
                                            havePermission: true,
                                            // havePermission: PermissionCheck([
                                            //     PermissionPUMK.pumkPerjanjianKerjasamaView.toString(),
                                            // ]),
                                        },
                                        {
                                            text: "FPKK",
                                            link: "/tjsl/fpkk",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["fpkk"],
                                            ),
                                            havePermission: true,
                                            // havePermission: PermissionCheck([
                                            //     PermissionPUMK.pumkVerifikasiView.toString(),
                                            // ]),
                                        },
                                        {
                                            text: "SPM/PUM",
                                            link: "/tjsl/spm-pum",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["spm-pum"],
                                            ),
                                            havePermission: true,
                                            // havePermission: PermissionCheck([
                                            //     PermissionPUMK.pumkSpmPumView.toString(),
                                            // ]),
                                        },
                                    ],
                                    havePermission: true,
                                    // havePermission: PermissionCheck(
                                    //     [
                                    //         PermissionPUMK.pumkAssessmentView.toString(),
                                    //         PermissionPUMK.pumkMemoPenyalurView.toString(),
                                    //         PermissionPUMK.pumkFpkkView.toString(),
                                    //         PermissionPUMK.pumkPerjanjianKerjasamaView.toString(),
                                    //         PermissionPUMK.pumkVerifikasiView.toString(),
                                    //         PermissionPUMK.pumkSpmPumView.toString(),
                                    //     ],
                                    //     false,
                                    // ),
                                },
                                {
                                    text: "Seeting Parameter",
                                    subMenuOpen:
                                        showSettingParameter.includes(
                                            currentRoutesTwo,
                                        ),
                                    submenuItems: [
                                        {
                                            text: "Partai",
                                            link: "/tjsl/setting-parameter/partai",
                                            isActive: RouteActiveCheck(
                                                'partai',
                                                ["partai"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslMasterPartaiView.toString(),
                                            ]),
                                        },
                                    ],
                                    havePermission: true,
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
