import React, { forwardRef, Ref } from "react";
import { FieldError } from "react-hook-form";
import { Form, Input, SelectProps, InputRef, Select } from "antd";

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
        >
            <Select
                {...rest}
                defaultValue={value}
                style={{ width: 120 }}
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
