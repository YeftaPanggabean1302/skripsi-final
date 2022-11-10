import { Select, SelectProps } from "antd";
import React from "react";

type TSelectFilterProps = SelectProps & {
    filterText: string;
};

const SelectFilter: React.FC<TSelectFilterProps> = ({
    filterText,
    ...rest
}) => {
    return (
        <Select
            style={{ minWidth: "10rem", height: "40px" }}
            placeholder={
                <React.Fragment>
                    <img src="/images/filter-icon.svg" />
                    &nbsp; {filterText}
                </React.Fragment>
            }
            {...rest}
        />
    );
};

export default SelectFilter;
