import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import { CheckboxProps } from "antd";
import CheckboxInput from "../Inputs/CheckboxInput";

type ControlledCheckboxInputProps<T> = CheckboxProps & {
    label: string;
    control: Control<T, any>;
    name: Path<T>;
};

const ControlledCheckboxInput = <T,>({
    label,
    control,
    name,
    ...rest
}: ControlledCheckboxInputProps<T>): JSX.Element => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error } }) => (
                <CheckboxInput
                    {...field}
                    {...rest}
                    label={label}
                    error={error?.message}
                    checked={(field.value as unknown as never) || rest.value}
                />
            )}
        />
    );
};

export default ControlledCheckboxInput;
