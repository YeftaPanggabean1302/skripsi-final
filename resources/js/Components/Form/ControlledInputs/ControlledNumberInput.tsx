import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import { ColProps, InputNumberProps } from "antd";
import NumberInput from "../Inputs/NumberInput";

type ControlledNumberInputProps<T> = InputNumberProps & {
    placeholder: string;
    label: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control: Control<T, any>;
    name: Path<T>;
    labelCol?: ColProps;
    initialValue?: string;
    errorMessage?: string;
};

const ControlledNumberInput = <T,>({
    label,
    control,
    placeholder,
    name,
    labelCol,
    initialValue,
    errorMessage: propError,
    ...rest
}: ControlledNumberInputProps<T>): JSX.Element => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error: formError } }) => (
                <NumberInput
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

export default ControlledNumberInput;
