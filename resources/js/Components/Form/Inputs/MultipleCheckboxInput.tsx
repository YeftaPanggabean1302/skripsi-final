import { Checkbox, CheckboxProps, Form, InputRef } from "antd";
import { CheckboxChangeEvent } from "antd/lib/checkbox";
import React, { forwardRef, Ref, useState } from "react";
import {
    UseFieldArrayReplace,
} from "react-hook-form";

type MultipleCheckboxInputProps<T> = CheckboxProps & {
    error: string;
    label: string;
    replace: UseFieldArrayReplace<string[]>;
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
            replace,
            ...rest
        }: MultipleCheckboxInputProps<T>,
        ref: Ref<InputRef>
    ) => {
        const [isChecked, setIsChecked] = useState(currentValue?.includes(value) || false);
        const handleOnChange = (e: CheckboxChangeEvent): void => {
            // when console.log e.target.title exist but in CheckboxChangeEvent does not. temporarily use ts ignore
            // @ts-ignore
            if (e.target.checked) replace([...currentValue, e.target.title]);
            else {
                // @ts-ignore
                replace(currentValue.filter((it) => it !== e.target.title));
            }

            setIsChecked(!isChecked);
        };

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