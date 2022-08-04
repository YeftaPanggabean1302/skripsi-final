import React, { forwardRef, Ref } from "react";
import { Form, SelectProps, InputRef, Select } from "antd";

export type SelectOption = {
    label: string;
    value: number;
};

type SelectInputProps = SelectProps & {
    error: string;
    label: string;
    options: SelectOption[];
};

const SelectInput: React.FC<SelectInputProps> = forwardRef(
    (
        {
            placeholder,
            error,
            label,
            value,
            onChange,
            onBlur,
            options,
            ...rest
        }: SelectInputProps,
        ref: Ref<InputRef>
    ) => (
        <Form.Item
            label={label}
            validateStatus={!!error ? "error" : ""}
            help={error && error}
            labelCol={{ xs: 24 }}
        >
            <Select
                {...rest}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
            >
                {options.map((option) => {
                    return (
                        <Select.Option value={option.value} key={option.value}>
                            {option.label}
                        </Select.Option>
                    );
                })}
            </Select>
        </Form.Item>
    )
);

export default SelectInput;
