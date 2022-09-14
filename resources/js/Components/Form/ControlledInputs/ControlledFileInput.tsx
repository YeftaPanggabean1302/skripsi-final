import { ColProps, FormItemProps, UploadProps } from "antd";
import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import UploadFileInput from "../Inputs/UploadFileInput";

type ControlledFileProps<T> = UploadProps &
    FormItemProps & {
        placeholder: string;
        label: string;
        control: Control<T, any>;
        name: Path<T>;
        labelCol?: ColProps;
        module: string;
        prefix?: string | null;
        fileVersion?: number | null;
    };

const ControlledFileInput = <T,>({
    label,
    control,
    placeholder,
    name,
    module,
    prefix,
    fileVersion,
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
                    prefix={prefix}
                    fileVersion={fileVersion}
                />
            )}
        />
    );
};

export default ControlledFileInput;
