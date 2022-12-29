import { Button, ButtonProps } from "antd";
import Icon from "@ant-design/icons";
import React from "react";

import FilterIcon from "../Icon/FilterIcon";
import { icons } from "antd/lib/image/PreviewGroup";

const iconSizes = {
    middle: "1.4rem",
    large: "1.6rem",
};
const ButtonFilter = ({ size, ...rest }: ButtonProps) => {
    return (
        <Button
            style={{ display: "flex" }}
            type="ghost"
            icon={
                <Icon
                    component={FilterIcon}
                    style={{ fontSize: iconSizes[size] }}
                />
            }
            size={size}
            {...rest}
        />
    );
};

export default ButtonFilter;
