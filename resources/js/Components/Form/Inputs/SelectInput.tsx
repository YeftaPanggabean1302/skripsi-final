import React, { forwardRef, Ref } from "react";
import { Form, SelectProps, InputRef, Select, ColProps } from "antd";

export type SelectOption = {
    label: number | string;
    value: number | string;
};

type SelectInputProps = SelectProps & {
    error: string;
    label: string;
    options: SelectOption[];
    labelCol?: ColProps;
    required?: boolean;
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
            labelCol = { xs: 24 },
            disabled,
            required = false,
            ...rest
        }: SelectInputProps,
        ref: Ref<InputRef>,
    ) => (
        <Form.Item
            label={label}
            validateStatus={!!error ? "error" : ""}
            help={error && error}
            labelCol={labelCol}
            required={required}
        >
            <Select
                {...rest}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
            >
                {options.map((option) => {
                    return (
                        <Select.Option
                            value={option.value}
                            key={option.value}
                            disabled={disabled}
                        >
                            {option.label}
                        </Select.Option>
                    );
                })}
            </Select>
        </Form.Item>
    ),
);

export default SelectInput;
