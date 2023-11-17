import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import { ColProps, SelectProps } from "antd";
import SelectInput, { SelectOption } from "../Inputs/SelectInput";
import { Rule } from "antd/lib/form";

type ControlledSelectProps<T> = SelectProps & {
    placeholder: string;
    label?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control: Control<T, any>;
    name: Path<T>;
    options: SelectOption[];
    labelCol?: ColProps;
    required?: boolean;
    rules?: Rule[];
};

const ControlledSelectInput = <T,>({
    label,
    control,
    placeholder,
    name,
    options,
    required,
    rules,
    ...rest
}: ControlledSelectProps<T>): JSX.Element => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error } }) => (
                <SelectInput
                    {...field}
                    {...rest}
                    required={required}
                    label={label}
                    options={options}
                    placeholder={placeholder}
                    error={error?.message}
                    value={field.value}
                    rules={rules}
                />
            )}
        />
    );
};

export default ControlledSelectInput;
