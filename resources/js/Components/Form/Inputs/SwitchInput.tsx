import { ColProps, Form, InputRef, Switch, SwitchProps } from "antd";
import React, { forwardRef, Ref } from "react";
import { Path, PathValue } from "react-hook-form";

type SwitchInputProps<T> = SwitchProps & {
    error: string;
    label: React.ReactNode;
    labelCol?: ColProps;
    initialValue?: string;
    name: Path<T>;
    value: PathValue<T, string & Path<T>>;
};

const SwitchInput = forwardRef(
    <T,>(
        {
            error,
            label,
            name,
            value,
            labelCol,
            initialValue,
            onChange,
            ...rest
        }: SwitchInputProps<T>,
        ref: Ref<InputRef>
    ) => (
        <Form.Item
            label={label}
            name={name}
            labelCol={labelCol}
            validateStatus={!!error ? "error" : ""}
            help={error && error}
            initialValue={initialValue}
            valuePropName={"checked"}
        >
            <Switch defaultChecked {...rest} />
        </Form.Item>
    )
);

export default SwitchInput;
