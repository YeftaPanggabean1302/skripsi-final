import React, { useEffect, useState } from "react";

import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import { SuccessType } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";
import { checkActiveUrl, notifySuccess } from "@/Utils/utils";
import CaretDownOutlined from "@ant-design/icons/CaretDownOutlined";
import UserOutlined from "@ant-design/icons/UserOutlined";
import { Inertia } from "@inertiajs/inertia";
import {
    InertiaHead,
    Link as InertiaLink,
    usePage,
} from "@inertiajs/inertia-react";
import {
    Avatar,
    Badge,
    Breadcrumb,
    Dropdown,
    Empty,
    Layout,
    Menu,
    MenuProps,
    Space,
    Typography,
} from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import DashboardIcon from "@/Components/Icon/DashboardIcon";
import UserIcon from "@/Components/Icon/UserIcon";
import MasterDataIcon from "@/Components/Icon/MasterDataIcon";
import ProposalIcon from "@/Components/Icon/ProposalIcon";
import MemoIcon from "@/Components/Icon/MemoIcon";
import FpkkIcon from "@/Components/Icon/FpkkIcon";
import BastIcon from "@/Components/Icon/BastIcon";
import LegalizationIcon from "@/Components/Icon/LegalizationIcon";
import PksIcon from "@/Components/Icon/PksIcon";
import SpmIcon from "@/Components/Icon/SpmIcon";
import MonitoringIcon from "@/Components/Icon/MonitoringIcon";
import ReportIcon from "@/Components/Icon/ReportIcon";
import { debounce } from "lodash";
import classNames from "classnames";

const { Header, Content, Sider } = Layout;
const { Text } = Typography;

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
    label: React.ReactNode,
    key: React.Key,
    icon?: React.ReactNode,
    children?: MenuItem[],
    include?: string[],
) {
    return {
        key,
        icon,
        children,
        label: !children?.length ? (
            <InertiaLink href={key.toString()}>{label}</InertiaLink>
        ) : (
            label
        ),
    };
}

type MainProps = {
    children: React.ReactNode;
    title: string;
};

const MenuIcon = ({
    icon,
    width = 24,
    height = width,
}: {
    icon: React.ReactNode;
    width?: number;
    height?: number;
}) => (
    <Space
        style={{ width, height, justifyContent: "center" }}
        direction="horizontal"
        align="center"
        className="ant-menu-item-icon"
    >
        {icon}
    </Space>
);

const MenuLabel = ({ label }: { label: string }) => (
    <span style={{ fontSize: "13px" }}>{label}</span>
);

const SubMenuLabel = ({ label }: { label: string }) => (
    <span style={{ fontSize: "12px" }}>{label}</span>
);

export const Main: React.FC<MainProps> = ({ children, title }) => {
    const { success } = usePage().props;

    // User & Permission
    const userInfo = (usePage().props.user as TUserInfo)?.info || null;
    const permissionKeys: string[] =
        userInfo.role.permissions.map((perm) => {
            return perm.key;
        }) || [];

    const [selectedKeys, setSelectedKeys] = React.useState(null);
    const [openKeys, setOpenKeys] = React.useState(null);
    const legalReviewChildItems = [
        permissionKeys.includes(
            Permission.daftarPengajuanLegalReview.toString(),
        ) &&
            getItem(
                <SubMenuLabel label="Pengajuan Legal Review" />,
                Route.LegalReviewSubmission,
            ),
        permissionKeys.includes(Permission.daftarLegalReview.toString()) &&
            getItem(<SubMenuLabel label="Legal Review" />, Route.LegalReview),
    ].filter((e) => e);

    const reportChildItems = [
        permissionKeys.includes(
            Permission.daftarLaporanTahapanBerdasarkanSektor,
        ) &&
            getItem(
                <SubMenuLabel label="Tahapan Berdasarkan Sektor" />,
                Route.ReportSector,
            ),
        permissionKeys.includes(
            Permission.daftarLaporanAnggaranBerdasarkanSektor,
        ) &&
            getItem(
                <SubMenuLabel label="Realisasi Anggaran Berdasarkan Sektor" />,
                Route.ReportSectorBudget,
            ),
        permissionKeys.includes(
            Permission.daftarLaporanAlokasiKomitmenRealisasiBerdasarkanSektor,
        ) &&
            getItem(
                <SubMenuLabel label="Alokasi-Komitmen-Realisasi Berdasarkan Sektor" />,
                Route.ReportSectorRecap,
            ),
        permissionKeys.includes(
            Permission.daftarLaporanAnggaranBerdasarkanStakeholder,
        ) &&
            getItem(
                <SubMenuLabel label="Anggaran Berdasarkan Stakeholder" />,
                Route.ReportStakeholderBudget,
            ),
    ].filter((e) => e);

    const items = userInfo
        ? [
              getItem(
                  <MenuLabel label="Dashboard" />,
                  Route.Dashboard,
                  <MenuIcon icon={<DashboardIcon />} />,
              ),
              getItem(
                  <MenuLabel label="Data Pengguna" />,
                  "#IAM",
                  <MenuIcon icon={<UserIcon />} />,
                  [
                      permissionKeys.includes(
                          Permission.daftarUser.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Pengguna" />,
                              Route.User,
                          ),
                      permissionKeys.includes(
                          Permission.daftarRole.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Peran & Akses" />,
                              Route.RolePermission,
                          ),
                  ],
              ),
              getItem(
                  <MenuLabel label="Master Data" />,
                  "#MD",
                  <MenuIcon icon={<MasterDataIcon />} />,
                  [
                      permissionKeys.includes(
                          Permission.daftarSektor.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Sektor" />,
                              Route.Sectors,
                          ),
                      permissionKeys.includes(
                          Permission.daftarWilayah.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Wilayah" />,
                              Route.Locations,
                          ),
                      permissionKeys.includes(
                          Permission.daftarTemplateForm.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Template Form" />,
                              Route.TemplateForm,
                          ),
                      permissionKeys.includes(
                          Permission.daftarWhatsappTemplate.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Whatsapp Template" />,
                              Route.WhatsappTemplate,
                          ),
                      permissionKeys.includes(
                          Permission.daftarPenerimaBantuan.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Penerima Bantuan" />,
                              Route.Beneficiary,
                          ),
                      permissionKeys.includes(
                          Permission.daftarDokumenPendukung.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Dokumen Pendukung" />,
                              Route.SupportDocument,
                          ),
                      permissionKeys.includes(
                          Permission.daftarStakeholder.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Stakeholder" />,
                              Route.Stakeholders,
                          ),
                      permissionKeys.includes(
                          Permission.daftarHeadcount.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Headcount" />,
                              Route.Headcounts,
                          ),
                      permissionKeys.includes(
                          Permission.daftarReminder.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Reminder" />,
                              Route.Reminder,
                          ),
                      permissionKeys.includes(
                          Permission.daftarTemplateNotifikasi.toString(),
                      ) &&
                          getItem(
                              <SubMenuLabel label="Notifikasi" />,
                              Route.Notification,
                          ),
                  ],
              ),
              permissionKeys.includes(Permission.daftarProposal.toString()) &&
                  getItem(
                      <MenuLabel label="Proposal" />,
                      Route.Proposals,
                      <MenuIcon icon={<ProposalIcon />} />,
                  ),
              permissionKeys.includes(
                  Permission.daftarMemoPenyaluran.toString(),
              ) &&
                  getItem(
                      <MenuLabel label="Memo Penyaluran" />,
                      Route.DistributionMemo,
                      <MenuIcon icon={<MemoIcon />} />,
                  ),
              permissionKeys.includes(Permission.daftarFpkk.toString()) &&
                  getItem(
                      <MenuLabel label="FPKK" />,
                      Route.FPKK,
                      <MenuIcon icon={<FpkkIcon />} />,
                  ),
              legalReviewChildItems.length &&
                  getItem(
                      <MenuLabel label="Legal Review" />,
                      "#LG",
                      <MenuIcon icon={<LegalizationIcon />} />,
                      legalReviewChildItems,
                  ),
              (permissionKeys.includes(Permission.daftarDraftPks.toString()) ||
                  permissionKeys.includes(Permission.daftarPks.toString())) &&
                  getItem(
                      <MenuLabel label="PKS" />,
                      "#DRAFT-PKS-PKS",
                      <MenuIcon icon={<PksIcon />} />,
                      [
                          permissionKeys.includes(
                              Permission.daftarDraftPks.toString(),
                          ) &&
                              getItem(
                                  <SubMenuLabel label="Draft PKS" />,
                                  Route.DraftPKS,
                              ),
                          permissionKeys.includes(
                              Permission.daftarPks.toString(),
                          ) && getItem(<SubMenuLabel label="PKS" />, Route.PKS),
                      ],
                  ),
              permissionKeys.includes(Permission.daftarBast.toString()) &&
                  getItem(
                      <MenuLabel label="BAST" />,
                      Route.BAST,
                      <MenuIcon icon={<BastIcon />} />,
                  ),
              permissionKeys.includes(Permission.daftarSpmpum.toString()) &&
                  getItem(
                      <MenuLabel label="SPM/PUM" />,
                      Route.SPM,
                      <MenuIcon icon={<SpmIcon />} />,
                  ),
              permissionKeys.includes(
                  Permission.daftarPemantauanProgram.toString(),
              ) &&
                  getItem(
                      <MenuLabel label="Pemantauan Program" />,
                      Route.ProgramMonitoring,
                      <MenuIcon icon={<MonitoringIcon />} />,
                  ),
              reportChildItems.length &&
                  getItem(
                      <MenuLabel label="Laporan" />,
                      "#report",
                      <MenuIcon icon={<ReportIcon />} />,
                      reportChildItems,
                  ),
          ].filter((item) => {
              // check if it has child/sub menu
              if (!item.children) {
                  return true;
              }

              // run when there is child/sub menu
              const childMenu = item.children.filter(
                  (child: boolean | MenuItem) => child !== false,
              );

              if (childMenu.length > 0) {
                  return true;
              }

              // default return false
              return false;
          })
        : [];

    const [collapsed, setCollapsed] = useState(window.innerWidth < 992);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 992);
    useEffect(() => {
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const handleResize = debounce(() => {
        const isMobileTemp = window.innerWidth < 992;
        setIsMobile(isMobileTemp);
        setCollapsed(isMobileTemp);
    }, 1000);

    // Flash Message
    useEffect(() => {
        // Show Success
        if (success) {
            notifySuccess((success as SuccessType).message);
        }
    }, [success]);

    useEffect(() => {
        items?.map((item) => {
            // check is menu active
            const isMenuActive = checkActiveUrl(item.key as string);

            if (isMenuActive) {
                setSelectedKeys(item.key);
                setOpenKeys([]);
            }

            // check if sub menu active
            if (isMobile) return;
            item.children?.map((child) => {
                const isActive = checkActiveUrl(child.key as string);

                if (isActive) {
                    setSelectedKeys(child.key);
                    setOpenKeys([item.key]);
                }
            });
        });
    }, [isMobile]);

    const onOpenChange: MenuProps["onOpenChange"] = (keys) => {
        const latestOpenKey = keys.find((key) => openKeys?.indexOf(key) === -1);
        const rootSubmenuKeys = items.map((item) => item.key);

        if (rootSubmenuKeys?.indexOf(latestOpenKey!) === -1) {
            setOpenKeys(keys);
        } else {
            setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
        }
    };

    const profileHandler = () => {
        Inertia.visit(`${Route.User}/${userInfo.id}`);
    };

    const logoutHandler = () => {
        const isOk = confirm("Are you sure to logout?");
        if (isOk) Inertia.post(EndpointRoute.Logout);
    };

    const handleReadNotification = (id: string, linkOriginal: string) => {
        Inertia.post(`/notifications/${id}/read`, {
            link_original: linkOriginal,
        });
    };

    // filter notifications that have message
    const filteredNotifications = userInfo.unreadNotifications?.filter(
        (unreadNotification) => unreadNotification.message,
    );

    return (
        <Layout className="main-layout">
            <InertiaHead title={`${title} - ${process.env.MIX_APP_NAME}`} />

            <Sider
                theme="dark"
                collapsible
                collapsed={collapsed}
                trigger={null}
                onCollapse={(value) => setCollapsed(value)}
                width="270px"
                collapsedWidth={isMobile ? 0 : 80}
                className="sider main-sider"
            >
                <div style={{ height: "70px" }}>
                    <Space
                        size={14}
                        style={{ display: "none" }}
                        className={classNames(
                            "sider__container visible-lg",
                            collapsed && "collapsed",
                        )}
                    >
                        <img
                            className="sider__logo"
                            alt="logo"
                            src="/images/smi-logo.svg"
                            width="44px"
                            height="44px"
                        />

                        {!collapsed && (
                            <Text strong className="sider__company__title">
                                {process.env.MIX_APP_NAME || "SMI TJSL"}
                            </Text>
                        )}
                    </Space>
                </div>

                <Menu
                    theme="dark"
                    selectedKeys={selectedKeys}
                    openKeys={openKeys}
                    mode="inline"
                    items={items}
                    onOpenChange={onOpenChange}
                />
            </Sider>
            <Layout
                style={{
                    background: "#F7F7FD",
                }}
            >
                <Header className="main-header">
                    <Space
                        direction="horizontal"
                        size={8}
                        align="center"
                        style={{
                            color: "white",
                        }}
                    >
                        <img
                            className="sider__logo hidden-lg"
                            alt="logo"
                            src="/images/smi-logo.svg"
                            width="28px"
                            height="28px"
                            style={{ margin: "0 0 0 18px" }}
                        />
                        {React.createElement(
                            collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
                            {
                                className: "trigger",
                                onClick: () => setCollapsed(!collapsed),
                            },
                        )}
                        <Text className="header__title">{title}</Text>
                    </Space>

                    <Space
                        className="header__profile"
                        direction="horizontal"
                        size={0}
                    >
                        <Dropdown
                            trigger={["click"]}
                            overlay={
                                filteredNotifications?.length ? (
                                    <Menu
                                        className="card-scroll"
                                        style={{
                                            maxHeight: "400px",
                                            maxWidth:
                                                "clamp(300px, 400px, 100vw)",
                                        }}
                                        items={filteredNotifications?.map(
                                            (notification) => {
                                                return {
                                                    label: (
                                                        <div
                                                            style={{
                                                                width: "100%",
                                                            }}
                                                        >
                                                            {notification.message
                                                                .split("]")
                                                                .map((msg, i) =>
                                                                    i === 0 ? (
                                                                        <span
                                                                            style={{
                                                                                color: "var(--blue-primary-5)",
                                                                            }}
                                                                        >
                                                                            {`${msg}]`}
                                                                        </span>
                                                                    ) : (
                                                                        <Typography.Text type="secondary">
                                                                            {
                                                                                msg
                                                                            }
                                                                        </Typography.Text>
                                                                    ),
                                                                )}
                                                        </div>
                                                    ),
                                                    key: notification.id,
                                                    onClick: () =>
                                                        handleReadNotification(
                                                            notification.id,
                                                            notification.link_original,
                                                        ),
                                                };
                                            },
                                        )}
                                    />
                                ) : (
                                    <div
                                        style={{
                                            padding: "16px",
                                            background: "white",
                                        }}
                                    >
                                        <Empty />
                                    </div>
                                )
                            }
                        >
                            <Space
                                className="header__notification"
                                direction="horizontal"
                                size={0}
                            >
                                <Badge
                                    style={{
                                        backgroundColor: "#0B3C55",
                                        fontSize: "9px",
                                        fontWeight: "bold",
                                        boxShadow: "unset",
                                    }}
                                    count={filteredNotifications?.length || 0}
                                >
                                    <img
                                        className="hidden-lg"
                                        src="/images/notification-icon.svg"
                                        alt=""
                                        style={{
                                            height: "20px",
                                            width: "20px",
                                        }}
                                    />
                                    <img
                                        className="visible-lg"
                                        src="/images/notification-icon.svg"
                                        alt=""
                                        style={{
                                            height: "24px",
                                            width: "24px",
                                            display: "none",
                                        }}
                                    />
                                </Badge>
                            </Space>
                        </Dropdown>

                        <Dropdown
                            trigger={["click"]}
                            overlay={
                                <Menu
                                    items={[
                                        {
                                            label: "Profile",
                                            key: "profile",
                                            onClick: profileHandler,
                                        },
                                        {
                                            label: "Logout",
                                            key: "logout",
                                            danger: true,
                                            onClick: logoutHandler,
                                        },
                                    ]}
                                />
                            }
                        >
                            <Space className="header__avatar" size={0}>
                                <Avatar
                                    className="hidden-lg"
                                    size={28}
                                    style={{ background: "#00A0DE" }}
                                    icon={<img src="/images/avatar.png" />}
                                />
                                <Avatar
                                    className="visible-lg"
                                    size={50}
                                    style={{
                                        background: "#00A0DE",
                                        display: "none",
                                    }}
                                    icon={<img src="/images/avatar.png" />}
                                />
                                <Space
                                    className="profile-navigation__identity"
                                    direction="vertical"
                                    size={0}
                                >
                                    <Text style={{ color: "white" }}>
                                        {userInfo?.name || "N/A"}
                                    </Text>
                                    <Text
                                        type="secondary"
                                        style={{
                                            color: "white",
                                            fontSize: "12px",
                                            marginTop: "-4px",
                                        }}
                                    >
                                        {userInfo?.role.name || "N/A"}
                                    </Text>
                                </Space>
                                <CaretDownOutlined className="profile-navigation__icon" />
                            </Space>
                        </Dropdown>
                    </Space>
                </Header>
                <Layout className="custom-layout" hasSider>
                    {children}
                </Layout>
            </Layout>
        </Layout>
    );
};
