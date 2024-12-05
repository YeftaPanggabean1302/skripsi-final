import { ColProps, Form, InputRef, Switch, SwitchProps } from "antd";
import React, { forwardRef, Ref } from "react";
import { ControllerRenderProps, Path, PathValue } from "react-hook-form";

type SwitchInputProps<T> = Omit<SwitchProps, "onChange"> &
    ControllerRenderProps<T, Path<T>> & {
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
        }: SwitchInputProps<T>,
        ref: Ref<InputRef>,
    ) => {
        const handleOnChange = (data: boolean) => {
            onChange(data);
        };

        return (
            <Form.Item
                label={label}
                // name={name}
                labelCol={labelCol}
                validateStatus={!!error ? "error" : ""}
                help={error && error}
                initialValue={initialValue}
                // ref: https://github.com/ant-design/ant-design/issues/20803#issuecomment-601626759
                valuePropName="checked"
            >
                <Switch
                    defaultChecked={(value as boolean) || false}
                    onChange={handleOnChange}
                />
            </Form.Item>
        );
    },
);

export default SwitchInput;
