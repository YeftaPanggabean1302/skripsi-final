import { PermissionCheck } from "@/Utils/PermissionCheck";
import React, { useState } from "react";
import MenuItem from "./MenuItem";
import { RouteActiveCheck } from "@/Utils/RouteActiveCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const SidebarCustomTJSL = () => {
    const segment = window.location.pathname.split("/");
    const urlAfterTjsl = window.location.pathname.split("/tjsl/")[1] ?? "";
    const urlAfterSettings =
        window.location.pathname.split("/setting-parameter/")[1] ?? "";
    const urlAfterUserManagement =
        window.location.pathname.split("/user-management/")[1] ?? "";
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
        "spm-pum",
        "bast",
        "setting-parameter",
        "user-management",
        "anggaran",
    ];

    const showDokumenPenyalur = [
        "fsa",
        "survei",
        "assessment",
        "surat-pernyataan",
        "pks",
        "fpkk",
        "spm-pum",
        "bast",
    ];

    const showUserManagement = ["users", "roles"];

    const showSettingParameter = [
        "partai",
        "stakeholder-type",
        "tema",
        "sdgs",
        "general-setting",
    ];

    const showSektorPenyaluran = [
        "stakeholder-umum"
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
                        {PermissionCheck([
                            PermissionTJSL.tjslRekapPenyaluranStakeholderView.toString(),
                        ]) && (
                                <MenuItem
                                    icon="ti ti-briefcase"
                                    text="Stakeholder"
                                    link="/tjsl/rekap-penyaluran/stakeholder"
                                    isActive={RouteActiveCheck(
                                        urlAfterTjsl,
                                        [
                                            "rekap-penyaluran/stakeholder",
                                            "rekap-penyaluran/stakeholder/detail",
                                        ],
                                        ["stakeholder"],
                                        PermissionCheck([
                                            PermissionTJSL.tjslRekapPenyaluranStakeholderView.toString(),
                                        ]),
                                    )}
                                />
                            )}
                        {PermissionCheck([
                            PermissionTJSL.tjslRekapPenyaluranLembagaPenerimaBantuanView.toString(),
                        ]) && (
                                <MenuItem
                                    icon="fa fa-university"
                                    text="Lembaga Penerima Bantuan"
                                    link="/tjsl/rekap-penyaluran/lembaga-penerima-bantuan"
                                    isActive={RouteActiveCheck(
                                        urlAfterTjsl,
                                        [
                                            "rekap-penyaluran/lembaga-penerima-bantuan",
                                            "rekap-penyaluran/lembaga-penerima-bantuan/detail",
                                        ],
                                        ["lembaga-penerima-bantuan"],
                                        PermissionCheck([
                                            PermissionTJSL.tjslRekapPenyaluranLembagaPenerimaBantuanView.toString(),
                                        ]),
                                    )}
                                />
                            )}
                        {PermissionCheck([
                            PermissionTJSL.tjslAnggaranViewOnly.toString(),
                        ]) && (
                                <MenuItem
                                    icon="ti ti-briefcase"
                                    text="Anggaran Bantuan TJSL"
                                    link="/tjsl/anggaran-view"
                                    isActive={RouteActiveCheck(
                                        urlAfterTjsl,
                                        ["anggaran-view"],
                                        ["anggaran"],
                                        PermissionCheck([
                                            PermissionTJSL.tjslAnggaranViewOnly.toString(),
                                        ]),
                                    )}
                                />
                            )}
                        <MenuItem
                            icon="fa fa-pie-chart"
                            text="Sektor Penyaluran"
                            subMenuOpen={RouteActiveCheck(
                                urlAfterTjsl,
                                showSektorPenyaluran,
                                ["stakeholder-umum"],
                            )}
                            submenuItems={[
                                {
                                    text: "Stakeholder Umum",
                                    icon: "fa fa-university",
                                    link: "/tjsl/sektor-penyaluran/stakeholder-umum",
                                    isActive: RouteActiveCheck(
                                        urlAfterTjsl,
                                        ["stakeholder-umum"],
                                        [
                                            "sektor-penyaluran/stakeholder-umum",
                                            "sektor-penyaluran/stakeholder-umum/detail",
                                        ],
                                    ),
                                    havePermission: PermissionCheck([
                                        PermissionTJSL.tjslSektorPenyaluranUmumView.toString(),
                                    ]),
                                },
                            ]}
                        />

                        <MenuItem
                            icon="ti ti-view-list-alt"
                            text="Master Data"
                            subMenuOpen={RouteActiveCheck(
                                urlAfterTjsl,
                                showMasterData,
                                ["anggaran-view"],
                            )}
                            submenuItems={[
                                {
                                    text: "Lembaga Penerima Bantuan",
                                    icon: "fa fa-university",
                                    link: "/tjsl/lembaga-penerima-bantuan",
                                    isActive: RouteActiveCheck(
                                        urlAfterTjsl,
                                        ["lembaga-penerima-bantuan"],
                                        [
                                            "lembaga-penerima-bantuan/view",
                                            "lembaga-penerima-bantuan/detail/view",
                                        ],
                                    ),
                                    havePermission: PermissionCheck([
                                        PermissionTJSL.tjslLembagaPenerimaBantuanView.toString(),
                                    ]),
                                },
                                {
                                    text: "Stakeholder",
                                    link: "/tjsl/stakeholder",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "stakeholder",
                                    ]),
                                    havePermission: PermissionCheck([
                                        PermissionTJSL.tjslStakeholderView.toString(),
                                    ]),
                                },
                                {
                                    text: "Anggaran Bantuan TJSL",
                                    link: "/tjsl/anggaran",
                                    isActive: RouteActiveCheck(
                                        urlAfterTjsl,
                                        ["anggaran"],
                                        ["anggaran-view"],
                                    ),
                                    havePermission: PermissionCheck([
                                        PermissionTJSL.tjslAnggaranView.toString(),
                                    ]),
                                },
                                {
                                    text: "Memo Payung",
                                    link: "/tjsl/memo-payung",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "memo-payung",
                                    ]),
                                    havePermission: PermissionCheck([
                                        PermissionTJSL.tjslMemoPayungView.toString(),
                                    ]),
                                },
                                {
                                    text: "Memo Penyaluran",
                                    link: "/tjsl/memo-penyaluran",
                                    isActive: RouteActiveCheck(urlAfterTjsl, [
                                        "memo-penyaluran",
                                    ]),
                                    havePermission: PermissionCheck([
                                        PermissionTJSL.tjslMemoPenyaluranView.toString(),
                                    ]),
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
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslFsaView.toString(),
                                            ]),
                                        },
                                        // {
                                        //     text: "Survei",
                                        //     link: "/tjsl/survei",
                                        //     isActive: RouteActiveCheck(
                                        //         urlAfterTjsl,
                                        //         ["survei"],
                                        //     ),
                                        //     havePermission: PermissionCheck([
                                        //         PermissionTJSL.tjslSurveyView.toString(),
                                        //     ]),
                                        // },
                                        {
                                            text: "Assessment",
                                            link: "/tjsl/assessment",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["assessment"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslAssessmentView.toString(),
                                            ]),
                                        },
                                        {
                                            text: "Surat Pernyataan",
                                            link: "/tjsl/surat-pernyataan",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["surat-pernyataan"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslSuratPernyataanView.toString(),
                                            ]),
                                        },
                                        {
                                            text: "PKS",
                                            link: "/tjsl/pks",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["pks"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslPksView.toString(),
                                            ]),
                                        },
                                        {
                                            text: "FPKK",
                                            link: "/tjsl/fpkk",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["fpkk"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslFpkkView.toString(),
                                            ]),
                                        },
                                        {
                                            text: "SPM/PUM",
                                            link: "/tjsl/spm-pum",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["spm-pum"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslSpmPumView.toString(),
                                            ]),
                                        },
                                        {
                                            text: "BAST",
                                            link: "/tjsl/bast",
                                            isActive: RouteActiveCheck(
                                                urlAfterTjsl,
                                                ["bast"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslBastView.toString(),
                                            ]),
                                        },
                                    ],
                                    havePermission: PermissionCheck(
                                        [
                                            PermissionTJSL.tjslFsaView.toString(),
                                            PermissionTJSL.tjslSurveyView.toString(),
                                            PermissionTJSL.tjslAssessmentView.toString(),
                                            PermissionTJSL.tjslSuratPernyataanView.toString(),
                                            PermissionTJSL.tjslPksView.toString(),
                                            PermissionTJSL.tjslFpkkView.toString(),
                                            PermissionTJSL.tjslSpmPumView.toString(),
                                            PermissionTJSL.tjslBastView.toString(),
                                        ],
                                        false,
                                    ),
                                },
                                PermissionCheck(
                                    [
                                        PermissionTJSL.tjslMasterJenisStakeholderView.toString(),
                                        PermissionTJSL.tjslMasterPartaiView.toString(),
                                        PermissionTJSL.tjslMasterTemaView.toString(),
                                        PermissionTJSL.tjslGeneralSettingView.toString(),
                                        PermissionTJSL.tjslMasterSdgView.toString(),
                                    ],
                                    false,
                                ) && {
                                    text: "Setting Parameter",
                                    subMenuOpen:
                                        showSettingParameter.includes(
                                            currentRoutesTwo,
                                        ),
                                    submenuItems: [
                                        {
                                            text: "Partai",
                                            link: "/tjsl/setting-parameter/partai",
                                            isActive: RouteActiveCheck(
                                                urlAfterSettings,
                                                ["partai"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslMasterPartaiView.toString(),
                                            ]),
                                        },
                                        {
                                            text: "Jenis Stakeholder",
                                            link: "/tjsl/setting-parameter/stakeholder-type",
                                            isActive: RouteActiveCheck(
                                                urlAfterSettings,
                                                ["stakeholder-type"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslMasterJenisStakeholderView.toString(),
                                            ]),
                                        },
                                        {
                                            text: "Tema",
                                            link: "/tjsl/setting-parameter/tema",
                                            isActive: RouteActiveCheck(
                                                urlAfterSettings,
                                                ["tema"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslMasterTemaView.toString(),
                                            ]),
                                        },
                                        {
                                            text: "SDGs",
                                            link: "/tjsl/setting-parameter/sdgs",
                                            isActive: RouteActiveCheck(
                                                urlAfterSettings,
                                                ["sdgs"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslMasterSdgView.toString(),
                                            ]),
                                        },
                                        {
                                            text: "General Setting",
                                            link: "/tjsl/setting-parameter/general-setting",
                                            isActive: RouteActiveCheck(
                                                urlAfterSettings,
                                                ["general-setting"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.tjslGeneralSettingView.toString(),
                                            ]),
                                        },
                                    ],
                                    havePermission: true,
                                },
                                PermissionCheck(
                                    [
                                        PermissionTJSL.daftarRole.toString(),
                                        PermissionTJSL.daftarRole.toString(),
                                    ],
                                    false,
                                ) && {
                                    text: "Peran & Pengguna",
                                    subMenuOpen:
                                        showUserManagement.includes(
                                            currentRoutesTwo,
                                        ),
                                    submenuItems: [
                                        {
                                            text: "Pengguna",
                                            link: "/tjsl/user-management/users",
                                            isActive: RouteActiveCheck(
                                                urlAfterUserManagement,
                                                ["users"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.daftarRole.toString(),
                                            ]),
                                        },
                                        {
                                            text: "Peran",
                                            link: "/tjsl/user-management/roles",
                                            isActive: RouteActiveCheck(
                                                urlAfterUserManagement,
                                                ["roles"],
                                            ),
                                            havePermission: PermissionCheck([
                                                PermissionTJSL.daftarRole.toString(),
                                            ]),
                                        },
                                    ],
                                    havePermission: true,
                                },
                            ]}
                        />
                        {/* <MenuItem
                            icon="ti ti-user"
                            text="User Management"
                            link="/tjsl"
                            isActive={false}
                        /> */}
                    </ul>
                </nav>
            </aside>
        </>
    );
};

export default SidebarCustomTJSL;
