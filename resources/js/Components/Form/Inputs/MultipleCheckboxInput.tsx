import { Checkbox, CheckboxProps, Form, InputRef } from "antd";
import { CheckboxChangeEvent } from "antd/lib/checkbox";
import React, { forwardRef, Ref } from "react";
import {
    ArrayPath,
    UseFieldArrayAppend,
    UseFieldArrayRemove,
} from "react-hook-form";

type MultipleCheckboxInputProps<T> = CheckboxProps & {
    error: string;
    label: string;
    append: UseFieldArrayAppend<T, ArrayPath<T>>;
    remove: UseFieldArrayRemove;
    title: string;
    showLabel?: boolean;
    currentValue: string[];
};

const MultipleCheckboxInput = forwardRef(
    <T,>(
        {
            error,
            label,
            name,
            showLabel = true,
            value,
            currentValue,
            append,
            remove,
            ...rest
        }: MultipleCheckboxInputProps<T>,
        ref: Ref<InputRef>
    ) => {
        const handleOnChange = (e: CheckboxChangeEvent): void => {
            // when console.log e.target.title exist but in CheckboxChangeEvent does not. temporarily use ts ignore
            // @ts-ignore
            if (e.target.checked) append(e.target.title);
            else {
                const index = currentValue.findIndex(
                    // @ts-ignore
                    (value) => value === e.target.title
                );
                remove(index);
            }
        };

        const isChecked = currentValue?.includes(value) || false;

        return showLabel ? (
            <Form.Item
                label={label}
                name={name}
                labelCol={{ xl: 6 }}
                validateStatus={!!error ? "error" : ""}
                help={error && error}
            >
                <div>
                    <Checkbox
                        {...rest}
                        value={value}
                        name={name}
                        checked={isChecked}
                        onChange={handleOnChange}
                    />
                    <span style={{ marginLeft: "10px" }}>{rest.title}</span>
                </div>
            </Form.Item>
        ) : (
            <div>
                <Checkbox
                    {...rest}
                    name={name}
                    checked={isChecked}
                    onChange={handleOnChange}
                />
                <span style={{ marginLeft: "10px" }}>{rest.title}</span>
            </div>
        );
    }
);

export default MultipleCheckboxInput;