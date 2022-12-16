import { ColProps } from "antd";
import { TextAreaProps } from "antd/lib/input";
import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import TextAreaInput from "../Inputs/TextAreaInput";

type ControlledTextAreaInputProps<T> = TextAreaProps & {
    type?: string;
    placeholder: string;
    label: string;
    control: Control<T, any>;
    name: Path<T>;
    labelCol?: ColProps;
    initialValue?: string;
    errorMessage?: string;
};

const ControlledTextAreaInput = <T,>({
    label,
    type = "text",
    control,
    placeholder,
    name,
    labelCol,
    initialValue,
    errorMessage: propError,
    ...rest
}: ControlledTextAreaInputProps<T>): JSX.Element => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error: formError } }) => (
                <TextAreaInput
                    {...field}
                    {...rest}
                    label={label}
                    labelCol={labelCol}
                    placeholder={placeholder}
                    error={formError?.message || propError}
                    value={(field.value as unknown as never) || rest.value}
                    initialValue={initialValue}
                />
            )}
        />
    );
};

export default ControlledTextAreaInput;
