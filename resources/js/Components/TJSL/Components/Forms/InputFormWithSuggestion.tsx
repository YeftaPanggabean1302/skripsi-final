import React, { useState, useEffect } from "react";
import classNames from "classnames";
import { FixedSizeList as List } from "react-window";
import axios from "axios";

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
    value?: InputFormWithSuggestionValue;
    additionalParam?: Record<string, any>[] | Record<string, any>;
    onChange?: (
        value: InputFormWithSuggestionValue,
        suggestion?: Suggestion | null,
    ) => void; // changed: add suggestion param
    errorMessage?: string;
    onSuggestionSelected?: (suggestion: Suggestion) => void; // changed: pass suggestion
    onManualInput?: () => void;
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
    additionalParam = [],
}) => {
    // Use controlled value if provided, otherwise use internal state
    const [input, setInput] = useState(value?.value ?? "");
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [lastSelected, setLastSelected] = useState<string | null>(null);
    const [touched, setTouched] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);
    const [remoteError, setRemoteError] = useState<string | null>(null);

    const inputRef = React.useRef<HTMLInputElement>(null);
    const suggestionRef = React.useRef<HTMLDivElement>(null);

    // Helper to get CSRF token from meta tag
    const getCsrfToken = () => {
        const meta = document.querySelector('meta[name="csrf-token"]');
        return meta ? meta.getAttribute("content") : "";
    };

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
        const debounceTimeout = setTimeout(() => {
            const fetchSuggestions = async () => {
                if (input.length >= 5) {
                    let extraParams: Record<string, any> = {};
                    if (Array.isArray(additionalParam)) {
                        extraParams = Object.assign({}, ...additionalParam);
                    } else if (
                        typeof additionalParam === "object" &&
                        additionalParam !== null
                    ) {
                        extraParams = additionalParam;
                    }
                    try {
                        const csrfToken = getCsrfToken();
                        const res = await axios.post(
                            apiSuggestionUrl,
                            {
                                search: input,
                                ...extraParams,
                            },
                            {
                                headers: {
                                    "Content-Type": "application/json",
                                    ...(csrfToken
                                        ? { "X-CSRF-TOKEN": csrfToken }
                                        : {}),
                                },
                            },
                        );
                        const data = res.data;

                        setSuggestions(Array.isArray(data) ? data : []);
                        setShowSuggestions(true);
                    } catch (err) {
                        setSuggestions([]);
                        setShowSuggestions(false);
                    }
                } else {
                    setSuggestions([]);
                    setShowSuggestions(false);
                }
            };
            fetchSuggestions();
        }, 400); // debounce

        return () => clearTimeout(debounceTimeout);
    }, [input, apiSuggestionUrl, JSON.stringify(additionalParam)]);

    useEffect(() => {
        if (lastSelected !== null && input !== lastSelected) {
            setShowSuggestions(true);
            setLastSelected(null);
        }
    }, [input, apiSuggestionUrl]);

    // Validation logic (make error handling same as InputForm)
    useEffect(() => {
        let error: string | null = null;
        if (errorMessage) {
            error = errorMessage;
            setTouched(true); // <-- Ensure error is shown on submit
        } else if (required && touched && !input) {
            error = label ? `"${label}" dibutuhkan.` : "Field ini wajib diisi.";
        }
        setRemoteError(error);
    }, [input, required, touched, errorMessage, label]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInput(newValue);
        onChange?.({ id: 0, value: newValue }, null);
        setTouched(true);

        // Validation on change (same as InputForm)
        let error: string | null = null;
        if (required && !newValue) {
            error = label ? `"${label}" dibutuhkan.` : "Field ini wajib diisi.";
        }
        setRemoteError(error);

        if (onManualInput) onManualInput();
    };

    const handleSuggestionClick = async (suggestion: Suggestion) => {
        setInput(suggestion.name);
        onChange?.({ id: suggestion.id, value: suggestion.name }, suggestion);
        setShowSuggestions(false);
        setLastSelected(suggestion.name);
        setTouched(true);
        setRemoteError(null);
        if (onSuggestionSelected) onSuggestionSelected(suggestion);
        if (apiSuggestionReturnUrl) {
            await fetch(
                `${apiSuggestionReturnUrl}?id=${encodeURIComponent(
                    suggestion.id,
                )}`,
            );
        }
    };

    const showError = !!remoteError && touched;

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
            {showSuggestions && suggestions.length > 0 && (
                <div
                    ref={suggestionRef}
                    // Remove mt-1 to avoid pushing content, and ensure absolute positioning
                    className="bg-white border border-gray-300 rounded-md shadow-lg"
                    style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        top: "100%",
                        maxHeight: 300,
                        zIndex: 100,
                        overflow: "hidden",
                    }}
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
            {showError && (
                <div
                    className="invalid-feedback fs-10"
                    style={{ color: "red" }}
                >
                    {remoteError}
                </div>
            )}
        </div>
    );
};

export default InputFormWithSuggestion;
