import { ColProps, SelectProps } from "antd";
import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import UploadFileInput from "../Inputs/UploadFileInput";

type ControlledFileProps<T> = SelectProps & {
    placeholder: string;
    label: string;
    control: Control<T, any>;
    name: Path<T>;
    labelCol?: ColProps;
    module?: string;
};

const ControlledFileInput = <T,>({
    label,
    control,
    placeholder,
    name,
    options,
    module,
    ...rest
}: ControlledFileProps<T>): JSX.Element => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error } }) => (
                <UploadFileInput
                    {...field}
                    {...rest}
                    label={label}
                    error={error?.message}
                    placeholder={placeholder}
                    module={module}
                />
            )}
        />
    );
};

export default ControlledFileInput;
