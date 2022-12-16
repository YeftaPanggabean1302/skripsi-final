import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import { ColProps, SelectProps } from "antd";
import SelectInput, { SelectOption } from "../Inputs/SelectInput";

type ControlledSelectProps<T> = SelectProps & {
    placeholder: string;
    label?: string;
    control: Control<T, any>;
    name: Path<T>;
    options: SelectOption[];
    labelCol?: ColProps;
};

const ControlledSelectInput = <T,>({
    label,
    control,
    placeholder,
    name,
    options,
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
                    label={label}
                    options={options}
                    placeholder={placeholder}
                    error={error?.message}
                    value={field.value}
                />
            )}
        />
    );
};

export default ControlledSelectInput;
