import React, { forwardRef, Ref } from "react";
import { Form, Input, InputProps, InputRef, ColProps } from "antd";
import { EyeTwoTone, EyeInvisibleOutlined } from "@ant-design/icons";

type TextInputProps = InputProps & {
    error: string;
    label: string;
    labelCol?: ColProps;
    initialValue?: string;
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
            labelCol,
            initialValue,
            onChange,
            onBlur,
            ...rest
        }: TextInputProps,
        ref: Ref<InputRef>,
    ) => {
        return (
            <Form.Item
                label={label}
                name={name}
                labelCol={{ xs: 24 }}
                validateStatus={!!error ? "error" : ""}
                help={error && error}
                initialValue={initialValue || value}
            >
                {type === "password" ? (
                    <Input.Password
                        {...rest}
                        iconRender={(visible) =>
                            visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                        }
                        type="password"
                        placeholder={placeholder}
                        value={value || ""}
                        onChange={onChange}
                        name={name}
                        onBlur={onBlur}
                        ref={ref}
                    />
                ) : (
                    <Input
                        {...rest}
                        type={type}
                        placeholder={placeholder}
                        value={value || ""}
                        onChange={onChange}
                        name={name}
                        onBlur={onBlur}
                        ref={ref}
                    />
                )}
            </Form.Item>
        );
    },
);

export default TextInput;
