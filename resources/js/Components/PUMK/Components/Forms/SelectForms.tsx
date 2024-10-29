import React from "react";

interface SelectBoxItem {
    value: string;
    label: string;
}

interface SelectFormProps {
    label: string;
    addClass?: string;
    items: SelectBoxItem[];
}

const SelectForm = ({ label, addClass = "", items }: SelectFormProps) => {
    return (
        <>
            <div className="form-group">
                <label>{label}</label>
                <select className={`form-control ${addClass}`}>
                    {items.map((item) => (
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    ))}
                </select>
            </div>
        </>
    );
};

export default SelectForm;
