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
    const urlAfterSektorPenyaluran =
        window.location.pathname.split("/sektor-penyaluran/")[1] ?? "";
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
        "covenant",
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

    return (
        <>
            <aside className="left-panel pumk-aside">
                {/* <div className="overlay"></div> */}
                <div className="logo">
                    <a
                        className="navbar-brand pumk-navbar-brand d-flex align-items-end"
                        href="/tjsl"
                    >
                        {/* <img
                            className="sider__logo hidden-lg mx-1"
                            alt="logo"
                            src="/images/sidebar/smi-logo-white.png"
                            style={{ width: "80px" }}
                        />{" "} */}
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
                        {!PermissionCheck([PermissionTJSL.lpbPortalView.toString()]) && (
                            <MenuItem
                                icon="ti ti-pie-chart"
                                text="Dashboard"
                                link="/tjsl"
                                isActive={currentRoutes == undefined}
                            />
                        )}

                        {PermissionCheck([PermissionTJSL.lpbPortalView.toString()]) && (
                            <>
                                <MenuItem
                                    icon="ti ti-pie-chart"
                                    text="Dashboard"
                                    link="/tjsl/lpb-portal"
                                    isActive={currentRoutes === 'lpb-portal' && currentRoutesTwo == undefined}
                                />
                                <MenuItem
                                    icon="ti ti-files"
                                    text="Proposal"
                                    link="/tjsl/lpb-portal/proposals"
                                    isActive={currentRoutes === 'lpb-portal' && (currentRoutesTwo === 'proposals' || currentRoutesTwo === 'proposal')}
                                />
                            </>
                        )}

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
                                svgIcon={
                                    <svg
                                        width="30"
                                        height="30"
                                        viewBox="0 0 30 30"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M12.0252 0C9.01384 0 6.27051 0.994667 4.64717 1.80733C4.50051 1.88067 4.36362 1.95222 4.23651 2.022C3.98451 2.15933 3.76984 2.28733 3.59917 2.4L5.44584 5.11867L6.31518 5.46467C9.71251 7.17867 14.2685 7.17867 17.6665 5.46467L18.6532 4.95267L20.3992 2.4C20.0371 2.16474 19.6611 1.95168 19.2732 1.762C17.6578 0.958 14.9798 0 12.0258 0M7.73117 3.07733C7.0774 2.9543 6.43158 2.79223 5.79717 2.592C7.31784 1.91667 9.58384 1.2 12.0258 1.2C13.7172 1.2 15.3165 1.544 16.6392 1.98C15.0892 2.198 13.4352 2.568 11.8592 3.02333C10.6192 3.382 9.16984 3.34333 7.73117 3.07733ZM18.3712 6.45333L18.2072 6.536C14.4698 8.42133 9.51251 8.42133 5.77517 6.536L5.61984 6.45733C0.00450766 12.618 -4.28216 23.998 12.0252 23.998C28.3325 23.998 23.9418 12.4067 18.3712 6.45333ZM11.3325 12C10.9789 12 10.6397 12.1405 10.3897 12.3905C10.1397 12.6406 9.99918 12.9797 9.99918 13.3333C9.99918 13.687 10.1397 14.0261 10.3897 14.2761C10.6397 14.5262 10.9789 14.6667 11.3325 14.6667V12ZM12.6658 10.6667V10H11.3325V10.6667C10.6253 10.6667 9.94699 10.9476 9.44689 11.4477C8.94679 11.9478 8.66584 12.6261 8.66584 13.3333C8.66584 14.0406 8.94679 14.7189 9.44689 15.219C9.94699 15.719 10.6253 16 11.3325 16V18.6667C10.7525 18.6667 10.2585 18.2967 10.0745 17.778C10.0472 17.6931 10.0032 17.6146 9.94499 17.5471C9.88682 17.4795 9.81569 17.4244 9.73582 17.3848C9.65594 17.3452 9.56894 17.3221 9.47996 17.3167C9.39098 17.3113 9.30183 17.3239 9.21778 17.3536C9.13374 17.3833 9.0565 17.4295 8.99064 17.4896C8.92477 17.5497 8.87163 17.6223 8.83434 17.7033C8.79705 17.7843 8.77638 17.8719 8.77354 17.961C8.77071 18.0501 8.78577 18.1388 8.81784 18.222C9.00165 18.742 9.34219 19.1923 9.79256 19.5107C10.2429 19.8291 10.7809 20.0001 11.3325 20V20.6667H12.6658V20C13.3731 20 14.0514 19.719 14.5515 19.219C15.0516 18.7189 15.3325 18.0406 15.3325 17.3333C15.3325 16.6261 15.0516 15.9478 14.5515 15.4477C14.0514 14.9476 13.3731 14.6667 12.6658 14.6667V12C13.2458 12 13.7398 12.37 13.9238 12.8887C13.9511 12.9735 13.9952 13.052 14.0534 13.1196C14.1115 13.1871 14.1827 13.2423 14.2625 13.2819C14.3424 13.3215 14.4294 13.3446 14.5184 13.35C14.6074 13.3553 14.6965 13.3428 14.7806 13.3131C14.8646 13.2834 14.9419 13.2371 15.0077 13.1771C15.0736 13.117 15.1267 13.0443 15.164 12.9634C15.2013 12.8824 15.222 12.7948 15.2248 12.7057C15.2276 12.6166 15.2126 12.5278 15.1805 12.4447C14.9967 11.9246 14.6562 11.4744 14.2058 11.156C13.7554 10.8375 13.2174 10.6666 12.6658 10.6667ZM12.6658 16V18.6667C13.0195 18.6667 13.3586 18.5262 13.6087 18.2761C13.8587 18.0261 13.9992 17.687 13.9992 17.3333C13.9992 16.9797 13.8587 16.6406 13.6087 16.3905C13.3586 16.1405 13.0195 16 12.6658 16Z"
                                        />
                                    </svg>
                                }
                            />
                        )}

                        {PermissionCheck([
                            PermissionTJSL.tjslMemoPayungViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                text="Memo Payung"
                                link="/tjsl/rekap-penyaluran/memo-payung-view"
                                isActive={RouteActiveCheck(
                                    urlAfterTjsl,
                                    ["rekap-penyaluran/memo-payung-view"],
                                    [
                                        "rekap-penyaluran/memo-payung-view/detail",
                                    ],
                                    PermissionCheck([
                                        PermissionTJSL.tjslMemoPayungViewOnly.toString(),
                                    ]),
                                )}
                                svgIcon={
                                    <svg
                                        width="30"
                                        height="30"
                                        viewBox="0 0 30 30"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M27.5 6V6.5C27.5 6.89782 27.342 7.27936 27.0607 7.56066C26.7794 7.84196 26.3978 8 26 8C25.6022 8 25.2206 7.84196 24.9393 7.56066C24.658 7.27936 24.5 6.89782 24.5 6.5H14.3337C13.793 6.49893 13.267 6.32359 12.8337 6L9.5 3.5H3.5V19.5H11C11.3978 19.5 11.7794 19.658 12.0607 19.9393C12.342 20.2206 12.5 20.6022 12.5 21C12.5 21.3978 12.342 21.7794 12.0607 22.0607C11.7794 22.342 11.3978 22.5 11 22.5H3C2.33696 22.5 1.70107 22.2366 1.23223 21.7678C0.763392 21.2989 0.5 20.663 0.5 20V3C0.5 2.33696 0.763392 1.70107 1.23223 1.23223C1.70107 0.763392 2.33696 0.5 3 0.5H9.66625C10.207 0.501075 10.733 0.676409 11.1663 1L14.5 3.5H25C25.663 3.5 26.2989 3.76339 26.7678 4.23223C27.2366 4.70107 27.5 5.33696 27.5 6ZM27.5 15.5V21C27.5 21.3978 27.342 21.7794 27.0607 22.0607C26.7794 22.342 26.3978 22.5 26 22.5H17C16.6022 22.5 16.2206 22.342 15.9393 22.0607C15.658 21.7794 15.5 21.3978 15.5 21V15.5C15.5 15.1022 15.658 14.7206 15.9393 14.4393C16.2206 14.158 16.6022 14 17 14H17.5V13.5C17.5 12.4391 17.9214 11.4217 18.6716 10.6716C19.4217 9.92143 20.4391 9.5 21.5 9.5C22.5609 9.5 23.5783 9.92143 24.3284 10.6716C25.0786 11.4217 25.5 12.4391 25.5 13.5V14H26C26.3978 14 26.7794 14.158 27.0607 14.4393C27.342 14.7206 27.5 15.1022 27.5 15.5ZM20.5 14H22.5V13.5C22.5 13.2348 22.3946 12.9804 22.2071 12.7929C22.0196 12.6054 21.7652 12.5 21.5 12.5C21.2348 12.5 20.9804 12.6054 20.7929 12.7929C20.6054 12.9804 20.5 13.2348 20.5 13.5V14ZM24.5 17H18.5V19.5H24.5V17Z"
                                        />
                                    </svg>
                                }
                            />
                        )}

                        {PermissionCheck([
                            PermissionTJSL.tjslProposalViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                text="Proposal"
                                link="/tjsl/rekap-penyaluran/proposal-view"
                                isActive={RouteActiveCheck(
                                    urlAfterTjsl,
                                    ["rekap-penyaluran/proposal-view"],
                                    ["rekap-penyaluran/proposal-view/detail"],
                                    PermissionCheck([
                                        PermissionTJSL.tjslProposalViewOnly.toString(),
                                    ]),
                                )}
                                svgIcon={
                                    <svg
                                        width="30"
                                        height="30"
                                        viewBox="0 0 30 30"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            fill-rule="evenodd"
                                            clip-rule="evenodd"
                                            d="M13.9974 0.333333C13.9974 0.244928 13.9623 0.160143 13.8998 0.0976311C13.8373 0.035119 13.7525 0 13.6641 0H4.33073C3.35827 0 2.42564 0.386309 1.738 1.07394C1.05037 1.76158 0.664062 2.69421 0.664062 3.66667V22.3333C0.664062 23.3058 1.05037 24.2384 1.738 24.9261C2.42564 25.6137 3.35827 26 4.33073 26H17.6641C18.6365 26 19.5692 25.6137 20.2568 24.9261C20.9444 24.2384 21.3307 23.3058 21.3307 22.3333V9.196C21.3307 9.1076 21.2956 9.02281 21.2331 8.9603C21.1706 8.89779 21.0858 8.86267 20.9974 8.86267H14.9974C14.7322 8.86267 14.4778 8.75731 14.2903 8.56977C14.1028 8.38224 13.9974 8.12788 13.9974 7.86267V0.333333ZM14.9974 13.3333C15.2626 13.3333 15.517 13.4387 15.7045 13.6262C15.892 13.8138 15.9974 14.0681 15.9974 14.3333C15.9974 14.5985 15.892 14.8529 15.7045 15.0404C15.517 15.228 15.2626 15.3333 14.9974 15.3333H6.9974C6.73218 15.3333 6.47783 15.228 6.29029 15.0404C6.10275 14.8529 5.9974 14.5985 5.9974 14.3333C5.9974 14.0681 6.10275 13.8138 6.29029 13.6262C6.47783 13.4387 6.73218 13.3333 6.9974 13.3333H14.9974ZM14.9974 18.6667C15.2626 18.6667 15.517 18.772 15.7045 18.9596C15.892 19.1471 15.9974 19.4015 15.9974 19.6667C15.9974 19.9319 15.892 20.1862 15.7045 20.3738C15.517 20.5613 15.2626 20.6667 14.9974 20.6667H6.9974C6.73218 20.6667 6.47783 20.5613 6.29029 20.3738C6.10275 20.1862 5.9974 19.9319 5.9974 19.6667C5.9974 19.4015 6.10275 19.1471 6.29029 18.9596C6.47783 18.772 6.73218 18.6667 6.9974 18.6667H14.9974Z"
                                        />
                                    </svg>
                                }
                            />
                        )}

                        {PermissionCheck([
                            PermissionTJSL.tjslMemoPenyaluranViewOnly.toString(),
                        ]) && (
                            <MenuItem
                                text="Memo Penyaluran"
                                link="/tjsl/rekap-penyaluran/memo-penyaluran-view"
                                isActive={RouteActiveCheck(
                                    urlAfterTjsl,
                                    ["rekap-penyaluran/memo-penyaluran-view"],
                                    [
                                        "rekap-penyaluran/memo-penyaluran-view/detail",
                                    ],
                                    PermissionCheck([
                                        PermissionTJSL.tjslMemoPenyaluranViewOnly.toString(),
                                    ]),
                                )}
                                svgIcon={
                                    <svg
                                        width="30"
                                        height="30"
                                        viewBox="0 0 30 30"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            fill-rule="evenodd"
                                            clip-rule="evenodd"
                                            d="M15.3307 20.3359C15.3307 20.7893 15.3841 21.2293 15.4507 21.6693H3.33073C2.62349 21.6693 1.94521 21.3883 1.44511 20.8882C0.945014 20.3881 0.664063 19.7098 0.664062 19.0026V3.0026C0.664062 1.5226 1.85073 0.335938 3.33073 0.335938H11.3307L13.9974 3.0026H24.6641C25.3713 3.0026 26.0496 3.28356 26.5497 3.78365C27.0498 4.28375 27.3307 4.96203 27.3307 5.66927V13.4159C26.1574 12.7359 24.7974 12.3359 23.3307 12.3359C18.9174 12.3359 15.3307 15.9226 15.3307 20.3359ZM28.6641 17.6693L24.6641 14.3359V16.3359H19.3307V19.0026H24.6641V21.0026L28.6641 17.6693ZM21.9974 19.6693L17.9974 23.0026L21.9974 26.3359V24.3359H27.3307V21.6693H21.9974V19.6693Z"
                                        />
                                    </svg>
                                }
                            />
                        )}

                        {PermissionCheck([
                            PermissionTJSL.tjslSektorPenyaluranRegulatorView.toString(),
                            PermissionTJSL.tjslSektorPenyaluranUmumView.toString(),
                        ]) && (
                            <MenuItem
                                svgIcon={
                                    <svg
                                        width="30"
                                        height="30"
                                        viewBox="0 0 30 30"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path d="M0 2.66698C0 1.21764 1.19067 -0.053022 2.74933 0.0443113C8.2607 0.389221 13.4566 2.73422 17.3613 6.63897C21.2661 10.5437 23.6111 15.7396 23.956 21.251C24.0533 22.8096 22.7827 24.0003 21.3333 24.0003H2.66667C1.95942 24.0003 1.28115 23.7194 0.781048 23.2193C0.280951 22.7192 0 22.0409 0 21.3336V2.66698Z" />
                                    </svg>
                                }
                                text="Sektor Penyaluran"
                                subMenuOpen={RouteActiveCheck(
                                    urlAfterSektorPenyaluran,
                                    [
                                        "stakeholder-regulator",
                                        "stakeholder-umum",
                                    ],
                                )}
                                submenuItems={[
                                    PermissionCheck([
                                        PermissionTJSL.tjslSektorPenyaluranRegulatorView.toString(),
                                    ]) && {
                                        text: "Stakeholder Regulator",
                                        icon: "fa fa-user",
                                        link: "/tjsl/sektor-penyaluran/stakeholder-regulator",
                                        isActive: RouteActiveCheck(
                                            urlAfterSektorPenyaluran,
                                            ["stakeholder-regulator"],
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionTJSL.tjslSektorPenyaluranRegulatorView.toString(),
                                        ]),
                                    },
                                    PermissionCheck([
                                        PermissionTJSL.tjslSektorPenyaluranUmumView.toString(),
                                    ]) && {
                                        text: "Stakeholder Umum",
                                        icon: "fa fa-university",
                                        link: "/tjsl/sektor-penyaluran/stakeholder-umum",
                                        isActive: RouteActiveCheck(
                                            urlAfterSektorPenyaluran,
                                            ["stakeholder-umum"],
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionTJSL.tjslSektorPenyaluranUmumView.toString(),
                                        ]),
                                    },
                                ]}
                            />
                        )}

                        {PermissionCheck(
                            [
                                PermissionTJSL.tjslLembagaPenerimaBantuanView.toString(),
                                PermissionTJSL.tjslStakeholderView.toString(),
                                PermissionTJSL.tjslAnggaranView.toString(),
                                PermissionTJSL.tjslMemoPayungView.toString(),
                                PermissionTJSL.tjslMemoPenyaluranView.toString(),
                                PermissionTJSL.tjslProposalView.toString(),
                                PermissionTJSL.tjslProposalViewOnly.toString(),
                                PermissionTJSL.tjslFsaView.toString(),
                                PermissionTJSL.tjslAssessmentView.toString(),
                                PermissionTJSL.tjslSuratPernyataanView.toString(),
                                PermissionTJSL.tjslPksView.toString(),
                                PermissionTJSL.tjslFpkkView.toString(),
                                PermissionTJSL.tjslSpmPumView.toString(),
                                PermissionTJSL.tjslBastView.toString(),
                                PermissionTJSL.tjslCovenantsView.toString(),
                                PermissionTJSL.tjslMasterJenisStakeholderView.toString(),
                                PermissionTJSL.tjslMasterPartaiView.toString(),
                                PermissionTJSL.tjslMasterTemaView.toString(),
                                PermissionTJSL.tjslGeneralSettingView.toString(),
                                PermissionTJSL.tjslMasterSdgView.toString(),
                                PermissionTJSL.daftarRole.toString(),
                                PermissionTJSL.daftarUser.toString(),
                            ],
                            false,
                        ) && (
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
                                        isActive: RouteActiveCheck(
                                            urlAfterTjsl,
                                            ["stakeholder"],
                                        ),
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
                                        isActive: RouteActiveCheck(
                                            urlAfterTjsl,
                                            ["memo-payung"],
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionTJSL.tjslMemoPayungView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Memo Penyaluran",
                                        link: "/tjsl/memo-penyaluran",
                                        isActive: RouteActiveCheck(
                                            urlAfterTjsl,
                                            ["memo-penyaluran"],
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionTJSL.tjslMemoPenyaluranView.toString(),
                                        ]),
                                    },
                                    {
                                        text: "Proposal",
                                        link: "/tjsl/proposal",
                                        isActive: RouteActiveCheck(
                                            urlAfterTjsl,
                                            ["proposal"],
                                        ),
                                        havePermission: PermissionCheck(
                                            [
                                                PermissionTJSL.tjslProposalView.toString(),
                                                PermissionTJSL.tjslProposalCreate.toString(),
                                            ],
                                            true,
                                        ),
                                    },
                                    {
                                        text: "Proposal",
                                        link: "/tjsl/proposal/view",
                                        isActive: RouteActiveCheck(
                                            urlAfterTjsl,
                                            ["proposal"],
                                        ),
                                        havePermission: PermissionCheck(
                                            [
                                                PermissionTJSL.tjslProposalView.toString(),
                                                PermissionTJSL.tjslProposalApprove.toString(),
                                            ],
                                            true,
                                        ),
                                    },
                                    {
                                        text: "Proposal",
                                        link: "/tjsl/proposal/view",
                                        isActive: RouteActiveCheck(
                                            urlAfterTjsl,
                                            ["proposal"],
                                        ),
                                        havePermission: PermissionCheck(
                                            [
                                                PermissionTJSL.tjslProposalView.toString(),
                                                PermissionTJSL.tjslProposalSignature.toString(),
                                            ],
                                            true,
                                        ),
                                    },
                                    PermissionCheck(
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
                                    ) && {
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
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslFsaView.toString(),
                                                    ],
                                                ),
                                            },
                                             {
                                                text: "Survei",
                                                link: "/tjsl/survei",
                                                isActive: RouteActiveCheck(
                                                    urlAfterTjsl,
                                                    ["survei"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslSurveyCreate.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "Assessment",
                                                link: "/tjsl/assessment",
                                                isActive: RouteActiveCheck(
                                                    urlAfterTjsl,
                                                    ["assessment"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslAssessmentView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "Surat Pernyataan",
                                                link: "/tjsl/surat-pernyataan",
                                                isActive: RouteActiveCheck(
                                                    urlAfterTjsl,
                                                    ["surat-pernyataan"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslSuratPernyataanView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "PKS",
                                                link: "/tjsl/pks",
                                                isActive: RouteActiveCheck(
                                                    urlAfterTjsl,
                                                    ["pks"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslPksView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "FPKK",
                                                link: "/tjsl/fpkk",
                                                isActive: RouteActiveCheck(
                                                    urlAfterTjsl,
                                                    ["fpkk"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslFpkkView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "SPM/PUM",
                                                link: "/tjsl/spm-pum",
                                                isActive: RouteActiveCheck(
                                                    urlAfterTjsl,
                                                    ["spm-pum"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslSpmPumView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "BAST",
                                                link: "/tjsl/bast",
                                                isActive: RouteActiveCheck(
                                                    urlAfterTjsl,
                                                    ["bast"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslBastView.toString(),
                                                    ],
                                                ),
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
                                    {
                                        text: "Covenant",
                                        link: "/tjsl/covenant",
                                        isActive: RouteActiveCheck(
                                            urlAfterTjsl,
                                            ["covenant"],
                                        ),
                                        havePermission: PermissionCheck([
                                            PermissionTJSL.tjslCovenantsView.toString(),
                                        ]),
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
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslMasterPartaiView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "Jenis Stakeholder",
                                                link: "/tjsl/setting-parameter/stakeholder-type",
                                                isActive: RouteActiveCheck(
                                                    urlAfterSettings,
                                                    ["stakeholder-type"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslMasterJenisStakeholderView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "Tema",
                                                link: "/tjsl/setting-parameter/tema",
                                                isActive: RouteActiveCheck(
                                                    urlAfterSettings,
                                                    ["tema"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslMasterTemaView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "SDGs",
                                                link: "/tjsl/setting-parameter/sdgs",
                                                isActive: RouteActiveCheck(
                                                    urlAfterSettings,
                                                    ["sdgs"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslMasterSdgView.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "General Setting",
                                                link: "/tjsl/setting-parameter/general-setting",
                                                isActive: RouteActiveCheck(
                                                    urlAfterSettings,
                                                    ["general-setting"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.tjslGeneralSettingView.toString(),
                                                    ],
                                                ),
                                            },
                                        ],
                                        havePermission: true,
                                    },
                                    PermissionCheck(
                                        [
                                            PermissionTJSL.daftarRole.toString(),
                                            PermissionTJSL.daftarUser.toString(),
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
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.daftarRole.toString(),
                                                    ],
                                                ),
                                            },
                                            {
                                                text: "Peran",
                                                link: "/tjsl/user-management/roles",
                                                isActive: RouteActiveCheck(
                                                    urlAfterUserManagement,
                                                    ["roles"],
                                                ),
                                                havePermission: PermissionCheck(
                                                    [
                                                        PermissionTJSL.daftarRole.toString(),
                                                    ],
                                                ),
                                            },
                                        ],
                                        havePermission: true,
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

export default SidebarCustomTJSL;
