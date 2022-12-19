import React from "react";
import { InertiaLink } from "@inertiajs/inertia-react";
import { Breadcrumb } from "antd";
import { Content } from "antd/lib/layout/layout";

type BreadcrumbItem = {
    label: string;
    href: string;
};

type MainContentProps = {
    children: React.ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    style?: React.CSSProperties;
};

const MainContent = ({
    children,
    breadcrumbs,
    style = {},
}: MainContentProps) => {
    return (
        <Content
            style={{
                padding: "0 24px",
                display: "flex",
                flexDirection: "column",
                overflow: "auto",
                ...style,
            }}
        >
            {!!breadcrumbs?.length && (
                <Breadcrumb
                    separator="&#8226;"
                    style={{
                        marginTop: "16px",
                        marginBottom: "16px",
                    }}
                >
                    {breadcrumbs.map(({ label, href }, index) => (
                        <Breadcrumb.Item key={index}>
                            {href ? (
                                <InertiaLink href={href}>{label}</InertiaLink>
                            ) : (
                                label
                            )}
                        </Breadcrumb.Item>
                    ))}
                </Breadcrumb>
            )}
            <div
                style={{
                    paddingBottom: "16px",
                    paddingTop: "16px",
                    flexGrow: 1,
                }}
            >
                {children}
            </div>
        </Content>
    );
};

export default MainContent;
