import { Collapse } from "antd";
import classNames from "classnames";
import React from "react";

type LogCollapseInterface = typeof Collapse;

const LogCollapse: LogCollapseInterface = ({ className, ...rest }) => {
    return (
        <Collapse
            bordered={false}
            defaultActiveKey={["1"]}
            expandIconPosition="end"
            {...rest}
            className={classNames("log-collapse", className)}
        />
    );
};

LogCollapse.Panel = ({ className, ...rest }) => (
    <Collapse.Panel
        {...rest}
        className={classNames("log-collapse-panel", className)}
    />
);

export default LogCollapse;
