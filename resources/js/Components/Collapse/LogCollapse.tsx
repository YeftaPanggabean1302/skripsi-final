import { debounce } from "@/Utils/debounce";
import { Collapse } from "antd";
import classNames from "classnames";
import React, { Children, useEffect, useState } from "react";

type LogCollapseInterface = typeof Collapse;

const LogCollapse: LogCollapseInterface = ({ className, ...rest }) => {
    const [accordion, setAccordion] = useState(window.innerWidth < 992);
    useEffect(() => {
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const handleResize = debounce(() => {
        setAccordion(window.innerWidth < 992);
    }, 1000);
    return (
        <Collapse
            bordered={false}
            expandIconPosition="end"
            accordion={true}
            {...rest}
            className={classNames(
                "log-collapse",
                `collapse-childrens-${Children.count(rest.children)}`,
                className,
            )}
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
