import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import { InputProps } from "antd";
import TextInput from "../Inputs/TextInput";

type ControlledPasswordInputProps<T> = InputProps & {
    type?: string;
    placeholder: string;
    label: string;
    control: Control<T, any>;
    name: Path<T>;
};

const ControlledPasswordInput = <T,>({
    label,
    type = "password",
    control,
    placeholder,
    name,
    ...rest
}: ControlledPasswordInputProps<T>): JSX.Element => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error } }) => (
                <TextInput
                    {...field}
                    {...rest}
                    label={label}
                    type={type}
                    placeholder={placeholder}
                    error={error?.message}
                    value={field.value as unknown as never}
                />
            )}
        />
    );
};

export default ControlledPasswordInput;
