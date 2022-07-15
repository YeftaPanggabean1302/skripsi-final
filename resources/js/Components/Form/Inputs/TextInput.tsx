import React, { forwardRef, Ref } from "react";
import { Form, Input, InputProps, InputRef } from "antd";

type TextInputProps = InputProps & {
    error: string;
    label: string;
};

const TextInput: React.FC<TextInputProps> = forwardRef(
    (
        {
            type,
            placeholder,
            error,
            label,
            name,
            value,
            onChange,
            onBlur,
            ...rest
        }: TextInputProps,
        ref: Ref<InputRef>
    ) => (
        <Form.Item
            label={label}
            name={name}
            validateStatus={!!error ? "error" : ""}
            help={error && error}
        >
            <Input
                {...rest}
                type={type}
                placeholder={placeholder}
                defaultValue={value || ""}
                value={value || ""}
                onChange={onChange}
                name={name}
                onBlur={onBlur}
                ref={ref}
            />
        </Form.Item>
    )
);

export default TextInput;
