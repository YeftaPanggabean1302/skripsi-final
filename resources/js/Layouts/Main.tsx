import React, { useState } from "react";
import {
    Menu,
    Breadcrumb,
    Layout,
    MenuProps,
    Typography,
    Space,
    Avatar,
    Dropdown,
} from "antd";
import {
    PieChartOutlined,
    UserOutlined,
    CaretDownOutlined,
} from "@ant-design/icons";
import { Link as InertiaLink, usePage } from "@inertiajs/inertia-react";
import { EndpointRoute, Route } from "../Enums/Route";
import { Inertia } from "@inertiajs/inertia";
import { TUserInfo } from "../Modules/User";
import { Permission } from "../Enums/Permission";
import { checkPermission } from "../Utils/utils";
const { Header, Content, Sider } = Layout;
const { Text } = Typography;

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
    label: React.ReactNode,
    key: React.Key,
    icon?: React.ReactNode,
    children?: MenuItem[]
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
    const userInfo = (usePage().props.user as TUserInfo)?.info || null;
    const permissionKeys: string[] = userInfo.role.permissions.map((perm) => {
        return perm.key;
    }) || [];

    const items = userInfo ? [
        permissionKeys.includes(Permission.ShowDashboard.toString()) &&
        getItem("Dashboard", Route.Dashboard, <PieChartOutlined />),
        getItem("IAM", "#IAM", <PieChartOutlined />, [
            permissionKeys.includes(Permission.ShowUser.toString()) &&
            getItem("Users", Route.User),
            permissionKeys.includes(Permission.ShowRole.toString()) &&
            getItem("Role", Route.Role),
            permissionKeys.includes(Permission.ShowPermission.toString()) &&
            getItem("Permissions", Route.Permission),
            permissionKeys.includes(Permission.ShowRolePermission.toString()) &&
            getItem("Role Permission", Route.RolePermission),
        ]),
    ].filter((item) => {
        // check if it has child/sub menu
        if (!item.children) {
            return item !== null;
        }

        // run when there is child/sub menu
        const childMenu = item.children.filter(
            (child: boolean | MenuItem) => child !== false
        );

        if (childMenu.length > 0) {
            return true;
        }

        // default return false
        return false;
    }) : [];

    const [collapsed, setCollapsed] = useState(false);

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Sider
                theme="light"
                collapsible
                collapsed={collapsed}
                onCollapse={(value) => setCollapsed(value)}
                width="270px"
                style={{
                    borderRight: "1px solid #FAFAFD",
                    position: "fixed",
                    height: "100%",
                }}
            >
                <Space
                    size={14}
                    style={{
                        padding: "1.5rem",
                        height: "70px",
                        borderBottom: "1px solid #E7E8F2",
                        width: "100%",
                    }}
                >
                    <div
                        style={{
                            width: 44,
                            height: 44,
                            borderRadius: "12px",
                            background: "#01058A",
                        }}
                    />
                    {!collapsed && (
                        <Text
                            strong
                            style={{
                                fontSize: "22px",
                                whiteSpace: "nowrap",
                            }}
                        >
                            PT. SMI TJSL
                        </Text>
                    )}
                </Space>
                <Menu
                    theme="light"
                    defaultSelectedKeys={["1"]}
                    mode="inline"
                    items={items}
                    onClick={(info) => {
                        Inertia.visit(info.key);
                    }}
                    style={{ marginTop: "2rem", borderRight: "none" }}
                />
            </Sider>
            <Layout
                style={{
                    background: "#FAFAFD",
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
                    <Text
                        style={{
                            fontWeight: "500",
                            fontSize: "16px",
                        }}
                    >
                        {title}
                    </Text>
                    <Dropdown
                        trigger={["click"]}
                        overlay={
                            <Menu
                                onClick={(info) => {
                                    const isOk = confirm(
                                        "Are you sure to logout?"
                                    );
                                    if (isOk)
                                        Inertia.post(EndpointRoute.Logout);
                                }}
                                items={[
                                    {
                                        label: "Logout",
                                        key: "logout",
                                        danger: true,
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
                </Header>
                <Content
                    style={{
                        paddingBottom: "24px",
                        margin: "0 24px",
                    }}
                >
                    <Breadcrumb separator="•" style={{ margin: "24px 0" }}>
                        {breadcrumbs.map(({ label, href }, index) => (
                            <Breadcrumb.Item key={index}>
                                <InertiaLink href={href}>{label}</InertiaLink>
                            </Breadcrumb.Item>
                        ))}
                    </Breadcrumb>
                    <div>{children}</div>
                </Content>
            </Layout>
        </Layout>
    );
};
