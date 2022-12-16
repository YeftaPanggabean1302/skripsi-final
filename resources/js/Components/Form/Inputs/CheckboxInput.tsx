import React, { forwardRef, Ref } from "react";
import { Form, Input, InputProps, InputRef, Checkbox, CheckboxProps } from "antd";
import { EyeTwoTone, EyeInvisibleOutlined } from '@ant-design/icons';

type MyCheckboxProps = CheckboxProps & {
    error: string;
    label: string;
};

const CheckboxInput: React.FC<MyCheckboxProps> = forwardRef(
    (
        {
            error,
            label,
            name,
            ...rest
        }: MyCheckboxProps,
        ref: Ref<InputRef>
    ) => (
        <Form.Item
            name={name}
            validateStatus={!!error ? "error" : ""}
            help={error && error}
        >
            <Checkbox {...rest} name={name}>
                {label}
            </Checkbox>
        </Form.Item>
    )
);

export default CheckboxInput;
