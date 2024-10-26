import { CheckboxProps } from "antd";
import React from "react";
import { Control, Controller, Path, useFieldArray } from "react-hook-form";
import MultipleCheckboxInput from "../Inputs/MultipleCheckboxInput";

type ControlledMultipleCheckboxProps<T> = CheckboxProps & {
    label: string;
    control: Control<T, any>;
    name: Path<T>;
    title: string;
    showLabel?: boolean;
    currentValue: string[];
};

const ControlledMultipleCheckbox = <T,>({
    label,
    control,
    name,
    title,
    showLabel,
    currentValue,
    ...rest
}: ControlledMultipleCheckboxProps<T>): JSX.Element => {
    const { replace } = useFieldArray({
        control,
        name: name as never,
    });

    return (
        <></>
        // <Controller
        //     control={control}
        //     name={name}
        //     render={({ field, fieldState: { error } }) => (
        //         <MultipleCheckboxInput
        //             {...field}
        //             {...rest}
        //             label={label}
        //             error={error?.message}
        //             replace={replace}
        //             title={title}
        //             showLabel={showLabel}
        //             currentValue={currentValue}
        //             checked={(field.value as unknown as never) || rest.value}
        //         />
        //     )}
        // />
    );
};

export default ControlledMultipleCheckbox;
