import React, { Ref, forwardRef } from "react";
import { Form, SelectProps, Select, ColProps, InputRef } from "antd";
import { Rule } from "antd/lib/form";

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
    rules?: Rule[];
};

const SelectInput: React.FC<SelectInputProps> = forwardRef(
    (
        {
            placeholder,
            error,
            label,
            value,
            onChange,
            options,
            labelCol = { xs: 24 },
            disabled,
            required = false,
            rules,
            ...rest
        }: SelectInputProps,
        // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars, unused-imports/no-unused-vars
        ref: Ref<InputRef>,
    ) => (
        <Form.Item
            label={label}
            validateStatus={!!error ? "error" : ""}
            help={error && error}
            labelCol={labelCol}
            required={required}
            rules={rules}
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
