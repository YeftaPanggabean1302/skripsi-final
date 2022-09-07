import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import { ColProps, InputProps } from "antd";
import PercentageCheckbox from "../Inputs/PercentageCheckbox";

type ControlledPercentageCheckboxProps<T> = InputProps & {
    label: string;
    control: Control<T, any>;
    name: Path<T>;
    labelCol?: ColProps;
    initialValue?: string[];
    onlyChecked?: boolean;
};

const ControlledPercentageCheckbox = <T,>({
    label,
    control,
    name,
    labelCol,
    initialValue,
    onlyChecked,
    ...rest
}: ControlledPercentageCheckboxProps<T>): JSX.Element => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field: { value, ...field }, fieldState: { error } }) => (
                <PercentageCheckbox
                    {...field}
                    {...rest}
                    label={label}
                    labelCol={labelCol}
                    error={error?.message}
                    initialValue={initialValue}
                    onlyChecked={onlyChecked}
                />
            )}
        />
    );
};

export default ControlledPercentageCheckbox;
