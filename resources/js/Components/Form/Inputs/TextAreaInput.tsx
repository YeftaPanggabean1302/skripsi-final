import { ColProps, Form, InputRef } from "antd";
import TextArea, { TextAreaProps } from "antd/lib/input/TextArea";
import React, { forwardRef, Ref } from "react";

type TextAreaInputProps = TextAreaProps & {
    error: string;
    label: string;
    labelCol?: ColProps;
    initialValue?: string;
};

const TextAreaInput: React.FC<TextAreaInputProps> = forwardRef(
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
            ...rest
        }: TextAreaInputProps,
        ref: Ref<InputRef>
    ) => (
        <Form.Item
            label={label}
            name={name}
            labelCol={labelCol}
            validateStatus={!!error ? "error" : ""}
            help={error && error}
            initialValue={initialValue}
        >
            <TextArea
                {...rest}
                value={value || ""}
                onChange={onChange}
                name={name}
                onBlur={onBlur}
                ref={ref}
                rows={4}
                placeholder={placeholder}
            />
        </Form.Item>
    )
);

export default TextAreaInput;
