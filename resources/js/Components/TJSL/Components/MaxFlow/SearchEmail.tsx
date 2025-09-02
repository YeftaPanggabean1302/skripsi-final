import classNames from "classnames";
import { isNull } from "lodash";
import React, { useEffect, useState } from "react";

interface SearchEmailProperty {
    name: string;
    label?: string;
    value?: string | number;
    placeholder?: string;
    className?: string; // Optional additional class
    type?: "text"; // Restrict type to 'text' or 'number'
    onChange?: (value: string | number) => void;
    readOnly?: boolean;
    required?: boolean; // New prop to indicate if the field dibutuhkan
    minLength?: number;
    maxLength?: number;
    errorMessage?: string; // Prop for error message
    addClassLabel?: string;
    min?: string;
    onSync?: () => Promise<any>; // Function to call API
    onSyncSuccess?: (data: any, id?: any) => void; // Callback when data is found
    syncApiUrl?: string; // API URL as string
}

const SearchEmail: React.FC<SearchEmailProperty> = ({
    name,
    label,
    type = "text",
    onChange,
    className = "",
    value,
    placeholder = "",
    readOnly = false,
    required = false, // Default to false
    maxLength = 250,
    minLength = 3,
    errorMessage,
    addClassLabel = "",
    min = "",
    onSync,
    onSyncSuccess,
    syncApiUrl,
}) => {
    const [error, setError] = useState<string | null>(null);
    const [syncError, setSyncError] = useState<string | null>(null);

    // Whenever errorMessage prop changes, update local state
    useEffect(() => {
        setError(errorMessage || null);
    }, [errorMessage]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let newValue = e.target.value;

        // Only apply truncation for "text" type inputs
        if (
            type === "text" &&
            typeof newValue === "string" &&
            newValue.length > maxLength
        ) {
            newValue = newValue.slice(0, maxLength); // Truncate if it's text and exceeds maxLength
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (
            typeof newValue === "string" &&
            newValue.length > 0 &&
            !emailRegex.test(newValue)
        ) {
            setError("Format email tidak valid");
        } else {
            setError(null);
        }

        onChange?.(newValue);
    };

    const handleSync = async () => {
        setSyncError(null);
        let fetcher = onSync;
        if (!fetcher && syncApiUrl) {
            fetcher = async () => {
                // Pass user input as query param 'q'
                const url = new URL(syncApiUrl, window.location.origin);
                if (value !== undefined && value !== null && value !== "") {
                    url.searchParams.set("q", String(value));
                }
                const res = await fetch(url.toString());
                if (!res.ok) throw new Error("API error");
                return res.json();
            };
        }
        if (fetcher) {
            try {
                const data = await fetcher();
                if (
                    data === null ||
                    data === undefined ||
                    (Array.isArray(data) && data.length === 0) ||
                    (typeof data === "object" &&
                        !Array.isArray(data) &&
                        Object.keys(data).length === 0)
                ) {
                    setSyncError("Data tidak di temukan");
                    onSyncSuccess?.(null); // Notify parent that email does not exist
                } else {
                    setSyncError(null);
                    onSyncSuccess?.(data, data?.id ?? null);
                }
            } catch (e) {
                setSyncError("Data tidak di temukan");
                onSyncSuccess?.(null); // Notify parent that email does not exist
            }
        }
    };

    const updatedPlaceholder = maxLength
        ? `${placeholder} (max ${maxLength} characters)`
        : placeholder;

    return (
        <div className="form-group m-0">
            {label && (
                <label
                    className={`text-primary-tjsl fs-8 ${addClassLabel}`}
                    htmlFor={name}
                >
                    <span>{label}</span>
                    {required && <span style={{ color: "red" }}> *</span>}{" "}
                    {/* Indicate required field */}
                </label>
            )}
            <div style={{ position: "relative" }}>
                <input
                    type={type}
                    className={classNames("form-control fs-9", className, {
                        "is-invalid": error || syncError,
                    })}
                    value={value}
                    onChange={handleChange}
                    placeholder={updatedPlaceholder}
                    readOnly={readOnly}
                    name={name}
                    id={name}
                    style={{ borderRadius: "8px", paddingRight: "40px" }}
                    {...(min !== "" ? { min: min } : "")}
                />
                <button
                    type="button"
                    style={{
                        position: "absolute",
                        right: "8px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        height: "28px",
                        padding: "0 12px",
                        borderRadius: "6px",
                        border: "1px solid #00558D",
                        background: "white",
                        color: "#00558D",
                        fontSize: "12px",
                        cursor: "pointer",
                        zIndex: 2,
                    }}
                    tabIndex={0}
                    onClick={handleSync}
                >
                    Sync
                </button>
            </div>
            {error && (
                <div className="fs-10" style={{ color: "red" }}>
                    {error}
                </div>
            )}
            {syncError && (
                <div
                    className="fs-10"
                    style={{ color: "red", marginTop: "4px" }}
                >
                    {syncError}
                </div>
            )}
            {/* Display error message */}
        </div>
    );
};
export default SearchEmail;
