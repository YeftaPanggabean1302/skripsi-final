import React, { forwardRef, Ref } from "react";
import { Form, ColProps, InputNumber, InputNumberProps } from "antd";

type NumberInputProps = InputNumberProps & {
    error: string;
    label: string;
    labelCol?: ColProps;
    initialValue?: string;
};

const NumberInput: React.FC<NumberInputProps> = forwardRef(
    (
        {
            placeholder,
            error,
            label,
            name,
            value,
            labelCol,
            initialValue,
            onChange,
            onBlur,
            required,
            ...rest
        }: NumberInputProps,
        ref: Ref<HTMLInputElement>,
    ) => {
        return (
            <Form.Item
                label={label}
                name={name}
                labelCol={labelCol}
                validateStatus={!!error ? "error" : ""}
                help={error && error}
                initialValue={initialValue || value}
                required={required}
            >
                <InputNumber
                    {...rest}
                    placeholder={placeholder}
                    value={value || null}
                    onChange={onChange}
                    name={name}
                    onBlur={onBlur}
                    ref={ref}
                />
            </Form.Item>
        );
    },
);

export default NumberInput;
