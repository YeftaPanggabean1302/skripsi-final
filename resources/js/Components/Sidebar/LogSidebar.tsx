import { Space } from "antd";
import Sider from "antd/lib/layout/Sider";
import React from "react";

const LogSidebar = ({ children }: { children?: React.ReactNode }) => {
    return (
        <Sider
            theme="light"
            collapsible
            width="initial"
            className="log-sidebar"
            trigger={null}
        >
            {children}
        </Sider>
    );
};

export default LogSidebar;
