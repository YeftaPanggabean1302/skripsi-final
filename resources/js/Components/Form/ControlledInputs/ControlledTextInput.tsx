import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import { ColProps, InputProps } from "antd";
import TextInput from "../Inputs/TextInput";

type ControlledTextInputProps<T> = InputProps & {
    type?: string;
    placeholder: string;
    label: string;
    control: Control<T, any>;
    name: Path<T>;
    labelCol?: ColProps;
    initialValue?: string;
};

const ControlledTextInput = <T,>({
    label,
    type = "text",
    control,
    placeholder,
    name,
    labelCol,
    initialValue,
    ...rest
}: ControlledTextInputProps<T>): JSX.Element => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error } }) => (
                <TextInput
                    {...field}
                    {...rest}
                    label={label}
                    labelCol={labelCol}
                    type={type}
                    placeholder={placeholder}
                    error={error?.message}
                    value={(field.value as unknown as never) || rest.value}
                    initialValue={initialValue}
                />
            )}
        />
    );
};

export default ControlledTextInput;
