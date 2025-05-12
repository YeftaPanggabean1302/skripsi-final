import classNames from "classnames";
import React, { useEffect, useState } from "react";

// Presentational component for a single input form
interface LembagaPenerimaBantuanListItemValue {
    id: number | string;
    value: string;
}

interface LembagaPenerimaBantuanListItemProps {
    name: string;
    value?: LembagaPenerimaBantuanListItemValue;
    placeholder?: string;
    className?: string;
    type?: "text";
    onChange?: (value: LembagaPenerimaBantuanListItemValue) => void;
    readOnly?: boolean;
    required?: boolean;
    maxLength?: number;
    minLength?: number;
    errorMessage?: string;
    addClassLabel?: string;
    min?: string;
    index: number;
    onDelete?: () => void;
    apiSuggestionUrl?: string;
    apiSuggestionReturnUrl?: string;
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
    apiSuggestionUrl,
    apiSuggestionReturnUrl,
}) => {
    const [error, setError] = useState<string | null>(null);
    const [suggestions, setSuggestions] = useState<
        { id: string | number; name: string }[]
    >([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setError(errorMessage || null);
    }, [errorMessage]);

    const fetchSuggestions = async (query: string) => {
        if (!apiSuggestionUrl || !query) {
            setSuggestions([]);
            return;
        }
        setLoading(true);
        try {
            const res = await fetch(
                `${apiSuggestionUrl}?q=${encodeURIComponent(query)}`,
            );
            const data = await res.json();
            // Expecting array of {id, name}
            setSuggestions(Array.isArray(data) ? data : []);
        } catch {
            setSuggestions([]);
        }
        setLoading(false);
    };

    const fetchSuggestionDetail = async (selected: string) => {
        if (!apiSuggestionReturnUrl) return;
        try {
            await fetch(
                `${apiSuggestionReturnUrl}?q=${encodeURIComponent(selected)}`,
            );
        } catch {}
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let newValue = e.target.value;
        if (
            type === "text" &&
            typeof newValue === "string" &&
            newValue.length > maxLength
        ) {
            newValue = newValue.slice(0, maxLength);
        }
        onChange?.({ id: 0, value: newValue }); // manual input: id 0
        if (apiSuggestionUrl) {
            fetchSuggestions(newValue);
            setShowSuggestions(true);
        }
    };

    const handleSuggestionClick = (suggestion: {
        id: string | number;
        name: string;
    }) => {
        onChange?.({ id: suggestion.id, value: suggestion.name });
        setShowSuggestions(false);
        setSuggestions([]);
        if (apiSuggestionReturnUrl) {
            fetchSuggestionDetail(suggestion.name);
        }
    };

    const handleBlur = () => {
        setTimeout(() => setShowSuggestions(false), 100);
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
                    value={value?.value ?? ""}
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
                    onBlur={handleBlur}
                    autoComplete="off"
                    {...(min !== "" ? { min: min } : "")}
                />
                {/* Suggestion dropdown */}
                {apiSuggestionUrl &&
                    showSuggestions &&
                    suggestions.length > 0 && (
                        <div
                            style={{
                                position: "absolute",
                                left: 0,
                                right: 0,
                                top: "100%",
                                background: "#fff",
                                border: "1px solid #ccc",
                                borderRadius: "0 0 8px 8px",
                                zIndex: 10,
                                maxHeight: 180,
                                overflowY: "auto",
                            }}
                        >
                            {loading && (
                                <div style={{ padding: 8, fontSize: 12 }}>
                                    Loading...
                                </div>
                            )}
                            {suggestions.map((s, idx) => (
                                <div
                                    key={s.id ?? idx}
                                    style={{
                                        padding: "8px 16px",
                                        cursor: "pointer",
                                        borderBottom:
                                            idx === suggestions.length - 1
                                                ? "none"
                                                : "1px solid #eee",
                                        fontSize: 13,
                                    }}
                                    onMouseDown={() => handleSuggestionClick(s)}
                                >
                                    {s.name}
                                </div>
                            ))}
                        </div>
                    )}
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
    apiSuggestionUrl?: string;
    apiSuggestionReturnUrl?: string;
    value?: LembagaPenerimaBantuanListItemValue[]; // changed
    onChange?: (items: LembagaPenerimaBantuanListItemValue[]) => void; // changed
    errorMessage?: string; // new
}

const LembagaPenerimaBantuanList: React.FC<LembagaPenerimaBantuanListProps> = ({
    label,
    required = false,
    addClassLabel = "",
    placeholder = "",
    minLength = 3,
    maxLength = 20,
    min = "",
    apiSuggestionUrl,
    apiSuggestionReturnUrl,
    value,
    onChange,
    errorMessage,
}) => {
    const [items, setItems] = useState<LembagaPenerimaBantuanListItemValue[]>([
        { id: 0, value: "" },
    ]);

    // Sync with parent value
    useEffect(() => {
        if (Array.isArray(value)) {
            setItems(
                value.map((v) =>
                    typeof v === "object" && v !== null && "value" in v
                        ? v
                        : { id: 0, value: String(v) },
                ),
            );
        }
    }, [value]);

    const handleChange = (
        idx: number,
        val: LembagaPenerimaBantuanListItemValue,
    ) => {
        const newItems = items.map((item, i) =>
            i === idx ? { ...val } : item,
        );
        setItems(newItems);
        onChange?.(newItems);
    };

    const handleAdd = () => {
        const newItems = [...items, { id: 0, value: "" }];
        setItems(newItems);
        onChange?.(newItems);
    };

    const handleDelete = (idx: number) => {
        const newItems = items.filter((_, i) => i !== idx);
        setItems(newItems);
        onChange?.(newItems);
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
                    value={item}
                    placeholder={placeholder}
                    minLength={minLength}
                    maxLength={maxLength}
                    min={min}
                    index={idx + 1}
                    onChange={(val) => handleChange(idx, val)}
                    onDelete={() => handleDelete(idx)}
                    apiSuggestionUrl={apiSuggestionUrl}
                    apiSuggestionReturnUrl={apiSuggestionReturnUrl}
                />
            ))}
            {errorMessage && (
                <div className="invalid-feedback d-block">{errorMessage}</div>
            )}
        </div>
    );
};

export default LembagaPenerimaBantuanList;
