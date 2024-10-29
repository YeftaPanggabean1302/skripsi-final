import React from "react";

interface SelectBoxItem {
    value: string | number;
    label: string | number;
}

interface SelectBoxProps {
    label: string;
    addClass?: string;
    items: SelectBoxItem[];
}

const SelectBox = ({ label, addClass = "", items }: SelectBoxProps) => {
    return (
        <>
            <select className={`form-control ${addClass}`}>
                {items.map((item) => (
                    <option key={item.value} value={item.value}>
                        {item.label}
                    </option>
                ))}
            </select>
        </>
    );
};

export default SelectBox;
