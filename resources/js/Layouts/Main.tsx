import React, { useEffect, useState } from "react";

import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import { SuccessType } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";
import { checkActiveUrl, formatDate, notifySuccess } from "@/Utils/utils";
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
    Layout,
    Menu,
    MenuProps,
    Space,
    Typography,
} from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { TUnreadNotification } from "@/Modules/Notification";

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

type BreadcrumbItem = {
    label: string;
    href: string;
};

type MainProps = {
    children: React.ReactNode;
    title: string;
    breadcrumbs: BreadcrumbItem[];
    user: TUserInfo;
};

const MenuIcon = ({ src, width = 24 }: { src: string; width?: number }) => (
    <Space
        style={{ width: 24 }}
        direction="vertical"
        align="center"
        className="ant-menu-item-icon"
    >
        <img src={src} width={width} alt="" />
    </Space>
);

export const Main: React.FC<MainProps> = ({ children, title, breadcrumbs }) => {
    const { success } = usePage().props;

    // User & Permission
    const userInfo = (usePage().props.user as TUserInfo)?.info || null;
    const permissionKeys: string[] =
        userInfo.role.permissions.map((perm) => {
            return perm.key;
        }) || [];

    const [selectedKeys, setSelectedKeys] = React.useState(null);
    const [openKeys, setOpenKeys] = React.useState(null);

    const items = userInfo
        ? [
              getItem(
                  "Dashboard",
                  Route.Dashboard,
                  <MenuIcon src="/images/dashboard-icon.svg" />,
              ),
              getItem(
                  "Data Pengguna",
                  "#IAM",
                  <MenuIcon src="/images/user-icon.svg" />,
                  [
                      permissionKeys.includes(
                          Permission.daftarUser.toString(),
                      ) && getItem("Pengguna", Route.User),
                      permissionKeys.includes(
                          Permission.daftarRole.toString(),
                      ) && getItem("Peran & Akses", Route.RolePermission),
                      permissionKeys.includes(
                          Permission.daftarPenerimaBantuan.toString(),
                      ) && getItem("Penerima Bantuan", Route.Beneficiary),
                  ],
              ),
              getItem(
                  "Master Data",
                  "#MD",
                  <MenuIcon src="/images/masterdata-icon.svg" width={18} />,
                  [
                      permissionKeys.includes(
                          Permission.daftarSektor.toString(),
                      ) && getItem("Sektor", Route.Sectors),
                      permissionKeys.includes(
                          Permission.daftarWilayah.toString(),
                      ) && getItem("Wilayah", Route.Locations),
                      permissionKeys.includes(
                          Permission.daftarTemplateForm.toString(),
                      ) && getItem("Template Form", Route.TemplateForm),
                      permissionKeys.includes(
                          Permission.daftarDokumenPendukung.toString(),
                      ) && getItem("Dokumen Pendukung", Route.SupportDocument),
                      permissionKeys.includes(
                          Permission.daftarStakeholder.toString(),
                      ) && getItem("Stakeholder", Route.Stakeholders),
                      permissionKeys.includes(
                          Permission.daftarHeadcount.toString(),
                      ) && getItem("Headcount", Route.Headcounts),
                      permissionKeys.includes(
                          Permission.daftarReminder.toString(),
                      ) && getItem("Reminder", Route.Reminder),
                      permissionKeys.includes(
                          Permission.daftarTemplateNotifikasi.toString(),
                      ) && getItem("Notifikasi", Route.Notification),
                  ],
              ),
              permissionKeys.includes(Permission.daftarProposal.toString()) &&
                  getItem(
                      "Proposal",
                      Route.Proposals,
                      <MenuIcon src="/images/proposals-icon.svg" />,
                  ),
              permissionKeys.includes(
                  Permission.daftarMemoPenyaluran.toString(),
              ) &&
                  getItem(
                      "Memo Penyaluran",
                      Route.DistributionMemo,
                      <MenuIcon src="/images/memo-icon.svg" width={18} />,
                  ),
              getItem(
                  "FPKK",
                  Route.FPKK,
                  <MenuIcon src="/images/fpkk-icon.svg" width={20} />,
              ),
              getItem(
                  "Legal Review",
                  "#LG",
                  <MenuIcon src="/images/legalization-icon.svg" width={21} />,
                  [
                      getItem(
                          "Pengajuan Legal Review",
                          Route.LegalReviewSubmission,
                      ),
                      getItem("Legal Review", Route.LegalReview),
                  ],
              ),
              getItem(
                  "PKS",
                  "#PKS",
                  <MenuIcon src="/images/pks-icon.svg" width={20} />,
                  [
                      getItem("Draft PKS", Route.DraftPKS),
                      getItem("PKS", Route.PKS),
                  ],
              ),
              getItem(
                  "BAST",
                  Route.BAST,
                  <MenuIcon src="/images/bast-icon.svg" width={18} />,
              ),

              getItem(
                  "SPM/PUM",
                  Route.SPM,
                  <MenuIcon src="/images/spm-icon.svg" width={18} />,
              ),
              permissionKeys.includes(
                  Permission.daftarPemantauanProgram.toString(),
              ) &&
                  getItem(
                      "Pemantauan Program",
                      Route.ProgramMonitoring,
                      <img src="/images/program-monitoring-icon.svg" alt="" />,
                  ),
              getItem(
                  "Laporan",
                  "#report",
                  <MenuIcon src="/images/report-icon.svg" width={18} />,
                  [
                      getItem("Tahapan Berdasarkan Sektor", Route.ReportSector),
                      getItem(
                          "Realisasi Anggaran Berdasarkan Sektor",
                          Route.ReportSectorBudget,
                      ),
                      getItem(
                          "Alokasi-Komitmen-Realisasi Berdasarkan Sektor",
                          Route.ReportSectorRecap,
                      ),
                      getItem(
                          "Anggaran Berdasarkan Stakeholder",
                          Route.ReportStakeholderBudget,
                      ),
                  ],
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

    const [collapsed, setCollapsed] = useState(false);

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
            item.children?.map((child) => {
                const isActive = checkActiveUrl(child.key as string);

                if (isActive) {
                    setSelectedKeys(child.key);
                    setOpenKeys([item.key]);
                }
            });
        });
    }, []);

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
        // TODO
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

    return (
        <Layout>
            <InertiaHead title={`${title} - ${process.env.MIX_APP_NAME}`} />

            <Sider
                theme="light"
                collapsible
                collapsed={collapsed}
                trigger={null}
                onCollapse={(value) => setCollapsed(value)}
                width="270px"
                className="sider"
            >
                <Space size={14} className="sider__container">
                    <img
                        className="sider__logo"
                        alt="logo"
                        src="/images/smi-logo.svg"
                        width="44px"
                        height="44px"
                    />

                    {!collapsed && (
                        <Text strong className="sider__company__title">
                            {process.env.MIX_APP_NAME}
                        </Text>
                    )}
                </Space>
                <Menu
                    theme="light"
                    selectedKeys={selectedKeys}
                    openKeys={openKeys}
                    mode="inline"
                    items={items}
                    onOpenChange={onOpenChange}
                />
            </Sider>
            <Layout
                style={{
                    background: "#FFFFFF",
                }}
            >
                <Header
                    style={{
                        padding: 0,
                        height: "70px",
                        background: "#ffffff",
                        borderBottom: "1px solid #E7E8F2",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        lineHeight: "inherit",
                        position: "sticky",
                        top: 0,
                        zIndex: 10,
                    }}
                >
                    <Space direction="horizontal" size={12} align="center">
                        {React.createElement(
                            collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
                            {
                                className: "trigger",
                                onClick: () => setCollapsed(!collapsed),
                            },
                        )}
                        <Text
                            style={{
                                fontWeight: "600",
                                lineHeight: "64px",
                                fontSize: "24px",
                                color: "#25233A",
                            }}
                        >
                            {title}
                        </Text>
                    </Space>

                    <Space
                        direction="horizontal"
                        size={0}
                        style={{
                            height: "100%",
                            padding: "0 1rem",
                        }}
                    >
                        <Space
                            direction="horizontal"
                            size={0}
                            style={{
                                borderLeft: "1px solid #E7E8F2",
                                height: "100%",
                                padding: "0 1rem",
                                cursor: "pointer",
                            }}
                        >
                            <img src="/images/setting-icon.svg" alt="" />
                        </Space>
                        <Dropdown
                            trigger={["click"]}
                            overlayStyle={{
                                maxHeight: "400px",
                                overflow: "auto",
                            }}
                            overlayClassName="card-scroll"
                            overlay={
                                <Menu
                                    items={userInfo.unreadNotifications?.map(
                                        (notification) => {
                                            const {
                                                request_name,
                                                request_status,
                                                request_number,
                                                user_name,
                                            } = notification.data;
                                            return {
                                                label: (
                                                    <div
                                                        style={{
                                                            width: "400px",
                                                        }}
                                                    >
                                                        {request_name}{" "}
                                                        mengajukan{" "}
                                                        {request_status}{" "}
                                                        {request_number} kepada{" "}
                                                        {user_name} pada tanggal{" "}
                                                        {formatDate(
                                                            notification.created_at,
                                                        )}
                                                    </div>
                                                ),
                                                key: notification.id,
                                                onClick: () =>
                                                    handleReadNotification(
                                                        notification.id,
                                                        notification.data
                                                            .link_original,
                                                    ),
                                            };
                                        },
                                    )}
                                />
                            }
                        >
                            <Space
                                direction="horizontal"
                                size={0}
                                style={{
                                    borderLeft: "1px solid #E7E8F2",
                                    height: "100%",
                                    padding: "0 1rem",
                                    cursor: "pointer",
                                    position: "relative",
                                }}
                            >
                                <Badge count={userInfo.totalUnreadNofications}>
                                    <img
                                        src="/images/notification-icon.svg"
                                        alt=""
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
                            <Space
                                style={{
                                    borderLeft: "1px solid #E7E8F2",
                                    height: "100%",
                                    padding: "0 1rem",
                                    cursor: "pointer",
                                }}
                                size={0}
                            >
                                <Avatar size={50} icon={<UserOutlined />} />
                                <Space
                                    className="profile-navigation__identity"
                                    direction="vertical"
                                    size={0}
                                >
                                    <Text>{userInfo?.name || "N/A"}</Text>
                                    <Text
                                        type="secondary"
                                        style={{
                                            fontSize: "12px",
                                            marginTop: "-4px",
                                        }}
                                    >
                                        {userInfo?.role.name || "N/A"}
                                    </Text>
                                </Space>
                                <CaretDownOutlined
                                    className="profile-navigation__icon"
                                    style={{ color: "#A7A9C0" }}
                                />
                            </Space>
                        </Dropdown>
                    </Space>
                </Header>
                <Content
                    style={{
                        margin: "0 24px",
                    }}
                >
                    <Breadcrumb
                        separator="&#8226;"
                        style={{
                            marginTop: "2rem",
                        }}
                    >
                        {breadcrumbs.map(({ label, href }, index) => (
                            <Breadcrumb.Item key={index}>
                                {href ? (
                                    <InertiaLink href={href}>
                                        {label}
                                    </InertiaLink>
                                ) : (
                                    label
                                )}
                            </Breadcrumb.Item>
                        ))}
                    </Breadcrumb>
                    <div
                        style={{
                            paddingBottom: "24px",
                        }}
                    >
                        {children}
                    </div>
                </Content>
            </Layout>
        </Layout>
    );
};
