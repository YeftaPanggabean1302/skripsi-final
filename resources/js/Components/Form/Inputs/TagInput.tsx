import { Select, SelectProps } from "antd";
import { BaseOptionType, DefaultOptionType } from "antd/lib/select";
import React, { useMemo } from "react";

const TagInput = <
    ValueType = any,
    OptionType extends DefaultOptionType | BaseOptionType = DefaultOptionType,
>({
    value: valueProps,
    ...props
}: SelectProps<ValueType, OptionType>) => {
    const value = useMemo(() => {
        if (typeof valueProps === "string") {
            return valueProps.split(",");
        } else {
            return valueProps;
        }
    }, [valueProps]);

    return (
        <Select
            {...props}
            value={value}
            open={false}
            mode="tags"
            className="input-tag"
            tokenSeparators={[","]}
        />
    );
};

export default TagInput;
