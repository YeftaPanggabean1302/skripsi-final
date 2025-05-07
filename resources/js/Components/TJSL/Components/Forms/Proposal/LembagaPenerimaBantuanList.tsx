import classNames from "classnames";
import React, { useEffect, useState } from "react";

// Presentational component for a single input form
interface LembagaPenerimaBantuanListItemProps {
    name: string;
    value?: string | number;
    placeholder?: string;
    className?: string;
    type?: "text";
    onChange?: (value: string | number) => void;
    readOnly?: boolean;
    required?: boolean;
    maxLength?: number;
    minLength?: number;
    errorMessage?: string;
    addClassLabel?: string;
    min?: string;
    index: number;
    onDelete?: () => void;
}

const LembagaPenerimaBantuanListItem: React.FC<
    LembagaPenerimaBantuanListItemProps
> = ({
    name,
    type = "text",
    onChange,
    className = "",
    value,
    placeholder = "",
    readOnly = false,
    required = false,
    maxLength = 20,
    minLength = 3,
    errorMessage,
    addClassLabel = "",
    min = "",
    index,
    onDelete,
}) => {
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setError(errorMessage || null);
    }, [errorMessage]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let newValue = e.target.value;
        if (
            type === "text" &&
            typeof newValue === "string" &&
            newValue.length > maxLength
        ) {
            newValue = newValue.slice(0, maxLength);
        }
        onChange?.(newValue);
    };

    const updatedPlaceholder = maxLength
        ? `${placeholder} (max ${maxLength} characters)`
        : placeholder;

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                marginTop: "4px",
            }}
        >
            {/* Input with number circle and trash icon inside */}
            <div
                style={{
                    position: "relative",
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                }}
            >
                {/* Number circle inside input */}
                <span
                    style={{
                        position: "absolute",
                        left: "8px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        background: "#00558D",
                        color: "white",
                        fontWeight: 600,
                        fontSize: "13px",
                        zIndex: 2,
                        pointerEvents: "none",
                    }}
                >
                    {index}
                </span>
                <input
                    type={type}
                    className={classNames("form-control fs-9", className, {
                        "is-invalid": error,
                    })}
                    value={value}
                    onChange={handleChange}
                    placeholder={updatedPlaceholder}
                    readOnly={readOnly}
                    name={name}
                    id={name}
                    style={{
                        borderRadius: "8px",
                        paddingLeft: "40px",
                        paddingRight: "40px",
                    }}
                    {...(min !== "" ? { min: min } : "")}
                />
                {/* Trash icon button inside input, right side */}
                <button
                    type="button"
                    onClick={onDelete}
                    style={{
                        position: "absolute",
                        right: "8px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        display: "flex",
                        alignItems: "center",
                        height: "24px",
                        zIndex: 2,
                    }}
                    aria-label="Hapus"
                    tabIndex={0}
                >
                    {/* SVG Trash Icon */}
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#dc3545"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

// Parent component that manages the list
interface LembagaPenerimaBantuanListProps {
    label?: string;
    required?: boolean;
    addClassLabel?: string;
    placeholder?: string;
    minLength?: number;
    maxLength?: number;
    min?: string;
}

const LembagaPenerimaBantuanList: React.FC<LembagaPenerimaBantuanListProps> = ({
    label,
    required = false,
    addClassLabel = "",
    placeholder = "",
    minLength = 3,
    maxLength = 20,
    min = "",
}) => {
    const [items, setItems] = useState<{ value: string }[]>([{ value: "" }]);

    const handleChange = (idx: number, value: string | number) => {
        setItems((items) =>
            items.map((item, i) =>
                i === idx ? { ...item, value: value as string } : item,
            ),
        );
    };

    const handleAdd = () => {
        setItems((items) => [...items, { value: "" }]);
    };

    const handleDelete = (idx: number) => {
        setItems((items) => items.filter((_, i) => i !== idx));
    };

    return (
        <div className="form-group m-0">
            {label && (
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <label
                        className={`text-primary-tjsl fs-8 ${addClassLabel} m-0`}
                        style={{ flex: 1 }}
                    >
                        <span>{label}</span>
                        {required && <span style={{ color: "red" }}> *</span>}
                    </label>
                    <span
                        style={{
                            color: "#007bff",
                            fontSize: "12px",
                            cursor: "pointer",
                            marginLeft: "12px",
                            userSelect: "none",
                        }}
                        onClick={handleAdd}
                    >
                        Tambah data penerima bantuan
                    </span>
                </div>
            )}
            {items.map((item, idx) => (
                <LembagaPenerimaBantuanListItem
                    key={idx}
                    name={`lembaga-penerima-${idx}`}
                    value={item.value}
                    placeholder={placeholder}
                    minLength={minLength}
                    maxLength={maxLength}
                    min={min}
                    index={idx + 1}
                    onChange={(val) => handleChange(idx, val)}
                    onDelete={() => handleDelete(idx)}
                />
            ))}
        </div>
    );
};

export default LembagaPenerimaBantuanList;
