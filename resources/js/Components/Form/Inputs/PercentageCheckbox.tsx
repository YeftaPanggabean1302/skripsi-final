import React, {
    forwardRef,
    Ref,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { Form, InputProps, ColProps, Checkbox, InputNumber } from "antd";

type PercentageCheckboxInputProps = InputProps & {
    error?: string;
    label?: string;
    labelCol?: ColProps;
    onlyChecked?: boolean;
};

const PercentageCheckbox: React.FC<PercentageCheckboxInputProps> = forwardRef<
    HTMLInputElement,
    PercentageCheckboxInputProps
>(
    (
        {
            error,
            label,
            value,
            labelCol,
            onChange = () => null,
            onlyChecked = false,
        },
        ref,
    ) => {
        const checkboxCounter = useRef(0);
        const [prosentase, setProsentase] = useState("");
        const [listCheckbox, setListCheckbox] = useState([]);

        const handleRemove = (key) => {
            setListCheckbox((old) => {
                const newData = old.filter((checkbox) => checkbox.key !== key);
                handleOnChange(newData);
                return newData;
            });
        };

        const handleToggleCheck = (key) => {
            setListCheckbox((old) => {
                const newData = old.map((checkbox) => {
                    if (checkbox.key === key)
                        return { ...checkbox, isChecked: !checkbox.isChecked };
                    else return checkbox;
                });
                handleOnChange(newData);
                return newData;
            });
        };

        const handleOncheck = (key) => {
            if (onlyChecked) {
                handleRemove(key);
            } else {
                handleToggleCheck(key);
            }
        };

        const handleAdd = (newValue, sync = false) => {
            setListCheckbox((old) => {
                checkboxCounter.current = checkboxCounter.current + 1;
                const sumOldValues = old.reduce(
                    (a, c) => a + Number(c.value),
                    0,
                );
                let newData;
                if (
                    Number(newValue) > 0 &&
                    sumOldValues + Number(newValue) > 100
                ) {
                    newData = old;
                } else {
                    newData = [
                        ...old,
                        {
                            key: checkboxCounter.current,
                            isChecked: true,
                            value: newValue,
                        },
                    ];
                }
                if (!sync) {
                    handleOnChange(newData);
                }
                return newData;
            });
        };

        const handleOnChange = (data) => {
            const values = data.map((checkbox) => checkbox.value);
            onChange(values);
        };

        const initValue = useCallback(() => {
            if (Array.isArray(value)) {
                setListCheckbox([]);
                value.map((item) => handleAdd(item, true));
            }
        }, [value]);
        useEffect(() => initValue(), [value]);

        return (
            <>
                <Form.Item
                    label={label}
                    validateStatus={!!error ? "error" : ""}
                    help={error && error}
                    labelCol={labelCol}
                >
                    {listCheckbox.map((checkbox) => (
                        <Form.Item
                            required={false}
                            key={checkbox.key}
                            style={{
                                marginBottom: "0.5rem",
                            }}
                        >
                            <Form.Item noStyle>
                                <Checkbox
                                    checked={checkbox.isChecked}
                                    onChange={() => handleOncheck(checkbox.key)}
                                >
                                    {checkbox.value}%
                                </Checkbox>
                            </Form.Item>
                        </Form.Item>
                    ))}
                    <InputNumber
                        ref={ref}
                        prefix={
                            <Checkbox
                                style={{
                                    marginRight: "7px",
                                }}
                                disabled
                            />
                        }
                        addonAfter="%"
                        max="100"
                        min="0"
                        value={prosentase}
                        placeholder="Prosentase Contoh: 40"
                        onChange={(val) => setProsentase(val)}
                        onPressEnter={(e) => {
                            const event = e.target as HTMLInputElement;
                            const isExist = false;
                            if (
                                isNaN(Number(event.value)) ||
                                Number(event.value) <= 0 ||
                                Number(event.value) > 100 ||
                                isExist
                            )
                                return;

                            handleAdd(event.value);
                            setProsentase("");
                        }}
                        style={{
                            width: "100%",
                        }}
                    />
                </Form.Item>
            </>
        );
    },
);

export default PercentageCheckbox;
