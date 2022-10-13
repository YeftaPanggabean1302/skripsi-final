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
    Breadcrumb,
    Dropdown,
    Layout,
    Menu,
    MenuProps,
    Space,
    Typography,
} from "antd";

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
        label,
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
};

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
                  <img src="/images/dashboard-icon.svg" alt="" />,
              ),
              getItem(
                  "Data Pengguna",
                  "#IAM",
                  <img src="/images/user-icon.svg" alt="" />,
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
                  <img src="/images/masterdata-icon.svg" alt="" />,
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
                      "Proposals",
                      Route.Proposals,
                      <img src="/images/proposals-icon.svg" alt="" />,
                  ),
              permissionKeys.includes(
                  Permission.daftarMemoPenyaluran.toString(),
              ) &&
                  getItem(
                      "Memo Penyaluran",
                      Route.DistributionMemo,
                      <img src="/images/memo-icon.svg" alt="" />,
                  ),
              getItem(
                  "FPKK",
                  Route.FPKK,
                  <img src="/images/fpkk-icon.svg" alt="" />,
              ),
              getItem(
                  "Legal Review",
                  "#LG",
                  <img src="/images/legalization-icon.svg" alt="" />,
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
                  <img src="/images/pks-icon.svg" alt="" />,
                  [
                      getItem("Draft PKS", Route.DraftPKS),
                      getItem("PKS", Route.PKS),
                  ],
              ),
              getItem(
                  "BAST",
                  Route.BAST,
                  <img src="/images/bast-icon.svg" alt="" />,
              ),

              getItem(
                  "SPM/PUM",
                  Route.SPM,
                  <img src="/images/spm-icon.svg" alt="" />,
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
                  <img src="/images/report-icon.svg" alt="" />,
                  [
                      getItem("Tahapan Berdasarkan Sektor", Route.ReportSector),
                      getItem(
                          "Alokasi-Komitmen-Realisasi Berdasarkan Sektor",
                          Route.ReportSectorRecap,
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

    return (
        <Layout hasSider className="layout">
            <InertiaHead title={`${title} - ${process.env.MIX_APP_NAME}`} />
            <Sider
                style={{
                    overflow: "auto",
                    height: "100vh",
                    position: "fixed",
                    left: 0,
                    top: 0,
                    bottom: 0,
                }}
                theme="light"
                collapsible
                collapsed={collapsed}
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
                    onClick={(info) => {
                        Inertia.visit(info.key);
                    }}
                    onOpenChange={onOpenChange}
                />
            </Sider>
            <Layout
                style={{
                    background: "#FFFFFF",
                    marginLeft: collapsed ? 80 : 270,
                    transition: "all 200ms",
                }}
            >
                <Header
                    style={{
                        padding: 0,
                        paddingLeft: "1.5rem",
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
                    <Space direction="vertical" size={0}>
                        <Text
                            style={{
                                fontWeight: "600",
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
                            <img src="/images/notification-icon.svg" alt="" />
                        </Space>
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
                        paddingBottom: "24px",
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
                    <div>{children}</div>
                </Content>
            </Layout>
        </Layout>
    );
};
