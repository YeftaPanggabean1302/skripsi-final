import { ColProps, SwitchProps } from "antd";
import React from "react";
import { Control, Controller, Path } from "react-hook-form";
import SwitchInput from "../Inputs/SwitchInput";

type ControlledSwitchProps<T> = SwitchProps & {
    label: React.ReactNode;
    control: Control<T, any>;
    name: Path<T>;
    labelCol?: ColProps;
};

const ControlledSwitchInput = <T,>({
    label,
    control,
    name,
    ...rest
}: ControlledSwitchProps<T>): JSX.Element => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error } }) => (
                <SwitchInput
                    {...field}
                    {...rest}
                    onChange={field.onChange}
                    label={label}
                    error={error?.message}
                    name={field.name as unknown as never}
                    value={field.value as unknown as never}
                />
            )}
        />
    );
};

export default ControlledSwitchInput;
