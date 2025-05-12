import React, { useState, useEffect } from "react";
import classNames from "classnames";
import { FixedSizeList as List } from "react-window";

interface Suggestion {
    id: number | string;
    name: string;
}

interface InputFormWithSuggestionValue {
    id: number | string;
    value: string;
}

interface InputFormWithSuggestionProps {
    apiSuggestionUrl: string;
    apiSuggestionReturnUrl: string;
    label?: string;
    addClassLabel?: string;
    required?: boolean;
    className?: string;
    error?: boolean;
    placeholder?: string;
    value?: InputFormWithSuggestionValue; // changed
    onChange?: (value: InputFormWithSuggestionValue) => void; // changed
    errorMessage?: string;
    onSuggestionSelected?: () => void; // new
    onManualInput?: () => void; // new
}

const InputFormWithSuggestion: React.FC<InputFormWithSuggestionProps> = ({
    apiSuggestionUrl,
    apiSuggestionReturnUrl,
    label,
    addClassLabel = "",
    required = false,
    className = "",
    error = false,
    placeholder = "Type something...",
    value,
    onChange,
    errorMessage,
    onSuggestionSelected,
    onManualInput,
}) => {
    // Use controlled value if provided, otherwise use internal state
    const [input, setInput] = useState(value?.value ?? "");
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [lastSelected, setLastSelected] = useState<string | null>(null);
    const [touched, setTouched] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    const inputRef = React.useRef<HTMLInputElement>(null);
    const suggestionRef = React.useRef<HTMLDivElement>(null);

    // Sync internal state with value prop
    useEffect(() => {
        if (typeof value?.value === "string" && value.value !== input) {
            setInput(value.value);
        }
    }, [value]);

    // Handle closing suggestions when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                inputRef.current &&
                !inputRef.current.contains(event.target as Node) &&
                suggestionRef.current &&
                !suggestionRef.current.contains(event.target as Node)
            ) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (input.length >= 5) {
                const res = await fetch(
                    `${apiSuggestionUrl}/${encodeURIComponent(input)}`,
                );
                const data = await res.json();
                setSuggestions(Array.isArray(data) ? data : []);
                setShowSuggestions(true);
            } else {
                setSuggestions([]);
                setShowSuggestions(false);
            }
        };
        fetchSuggestions();
    }, [input, apiSuggestionUrl]);

    useEffect(() => {
        if (lastSelected !== null && input !== lastSelected) {
            setShowSuggestions(true);
            setLastSelected(null);
        }
    }, [input, apiSuggestionUrl]);

    // Validation logic (like InputForm)
    useEffect(() => {
        if (errorMessage) {
            setLocalError(errorMessage);
        } else if (required && touched && !input) {
            setLocalError("Field ini wajib diisi.");
        } else {
            setLocalError(null);
        }
    }, [input, required, touched, errorMessage]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInput(newValue);
        onChange?.({ id: 0, value: newValue }); // always id: 0 for manual input
        setTouched(true);
        // Validation on change
        if (required && !newValue) {
            setLocalError("Field ini wajib diisi.");
        } else {
            setLocalError(null);
        }
        // Call onManualInput if provided
        if (onManualInput) onManualInput();
    };

    const handleSuggestionClick = async (suggestion: Suggestion) => {
        setInput(suggestion.name);
        onChange?.({ id: suggestion.id, value: suggestion.name });
        setShowSuggestions(false);
        setLastSelected(suggestion.name);
        setTouched(true);
        setLocalError(null);
        // Call onSuggestionSelected if provided
        if (onSuggestionSelected) onSuggestionSelected();
        await fetch(
            `${apiSuggestionReturnUrl}?id=${encodeURIComponent(suggestion.id)}`,
        );
    };

    const showError = error || (!!localError && touched);

    return (
        <div className="form-group m-0">
            {label && (
                <label className={`text-primary-tjsl fs-8 ${addClassLabel}`}>
                    <span>{label}</span>
                    {required && <span style={{ color: "red" }}> *</span>}{" "}
                </label>
            )}
            <input
                ref={inputRef}
                type="text"
                className={classNames("form-control fs-9", className, {
                    "is-invalid": showError,
                })}
                placeholder={placeholder}
                value={input}
                onChange={handleInputChange}
                onFocus={() => {
                    if (suggestions.length > 0) setShowSuggestions(true);
                    setTouched(true);
                }}
                style={{ borderRadius: "8px" }}
                required={required}
                onBlur={() => setTouched(true)}
            />
            {showError && (
                <div className="invalid-feedback d-block">{localError}</div>
            )}
            {showSuggestions && suggestions.length > 0 && (
                <div
                    ref={suggestionRef}
                    className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md mt-1 shadow-lg"
                    style={{ maxHeight: 300, zIndex: 10, overflow: "hidden" }}
                >
                    <List
                        height={160}
                        itemCount={suggestions.length}
                        itemSize={40}
                        width="100%"
                        itemData={suggestions}
                    >
                        {({ index, data }) => {
                            const s = data[index];
                            return (
                                <div
                                    key={s.id}
                                    style={{
                                        borderBottom: "1px solid #C6C6C9",
                                    }}
                                    className="p-2 hover:bg-gray-100 cursor-pointer list-none"
                                    onClick={() => handleSuggestionClick(s)}
                                >
                                    {s.name}
                                </div>
                            );
                        }}
                    </List>
                </div>
            )}
        </div>
    );
};

export default InputFormWithSuggestion;
