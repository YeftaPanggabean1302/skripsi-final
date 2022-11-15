import { Select, SelectProps } from "antd";
import React from "react";

type TSelectFilterProps = SelectProps & {
    filterText: string;
    icon?: React.ReactNode;
};

const SelectFilter: React.FC<TSelectFilterProps> = ({
    filterText,
    icon,
    ...rest
}) => {
    return (
        <Select
            style={{ minWidth: "10rem", height: "40px" }}
            placeholder={
                <React.Fragment>
                    {icon ?? <img src="/images/filter-icon.svg" />}
                    &nbsp; {filterText}
                </React.Fragment>
            }
            {...rest}
        />
    );
};

export default SelectFilter;
