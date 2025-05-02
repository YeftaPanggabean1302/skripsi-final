import classNames from "classnames";
import { isNull } from "lodash";
import React, { useEffect, useRef, useState } from "react";

interface GoogleAddressValue {
    address: string;
    lat: number | null;
    lng: number | null;
}

interface GoogleAddressProperty {
    name: string;
    label?: string;
    value?: GoogleAddressValue | string | number;
    placeholder?: string;
    className?: string;
    onChange?: (value: GoogleAddressValue) => void;
    readOnly?: boolean;
    required?: boolean;
    errorMessage?: string;
    addClassLabel?: string;
    min?: string;
    module?: string;
}

const GOOGLE_MAPS_API_KEY = "AIzaSyDe4FsF5jvvgX_H7CfyN4BJDMBWcvBX3Yc"; // Replace with your API key

function loadGoogleMapsScript(callback: () => void) {
    if (typeof window !== "undefined" && !(window as any).google) {
        const script = document.createElement("script");
        script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`;
        script.async = true;
        script.onload = callback;
        document.body.appendChild(script);
    } else if ((window as any).google) {
        callback();
    }
}

const GoogleAddress: React.FC<GoogleAddressProperty> = ({
    name,
    label,
    onChange,
    className = "",
    value,
    placeholder = "",
    readOnly = false,
    required = false,
    errorMessage,
    addClassLabel = "",
    min = "",
    module = "",
}) => {
    const [error, setError] = useState<string | null>(null);
    const [address, setAddress] = useState<string>(
        typeof value === "object" && value !== null && "address" in value
            ? value.address
            : typeof value === "string"
            ? value
            : "",
    );
    const [lat, setLat] = useState<number | null>(
        typeof value === "object" && value !== null && "lat" in value
            ? value.lat
            : null,
    );
    const [lng, setLng] = useState<number | null>(
        typeof value === "object" && value !== null && "lng" in value
            ? value.lng
            : null,
    );
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [loadingSuggestions, setLoadingSuggestions] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const autocompleteServiceRef = useRef<any>(null);
    const geocoderRef = useRef<any>(null);
    const suggestionsTimeout = useRef<NodeJS.Timeout | null>(null);

    // Load Google Maps JS SDK
    useEffect(() => {
        loadGoogleMapsScript(() => {
            if (window.google) {
                autocompleteServiceRef.current =
                    new window.google.maps.places.AutocompleteService();
                geocoderRef.current = new window.google.maps.Geocoder();
            }
        });
    }, []);

    // Whenever errorMessage prop changes, update local state
    useEffect(() => {
        setError(errorMessage || null);
    }, [errorMessage]);

    // Update local state if value prop changes from outside
    useEffect(() => {
        if (typeof value === "object" && value !== null && "address" in value) {
            setAddress(value.address);
            setLat(value.lat);
            setLng(value.lng);
        } else if (typeof value === "string") {
            setAddress(value);
            setLat(null);
            setLng(null);
        }
    }, [value]);

    // Lookup address using Google Maps JS SDK Geocoder
    const lookupAddress = (inputAddress: string) => {
        if (!inputAddress) {
            setLat(null);
            setLng(null);
            if (onChange) onChange({ address: "", lat: null, lng: null });
            return;
        }
        if (!geocoderRef.current) return;
        geocoderRef.current.geocode(
            { address: inputAddress },
            (results: any, status: any) => {
                if (status === "OK" && results && results.length > 0) {
                    const result = results[0];
                    const location = result.geometry.location;
                    setLat(location.lat());
                    setLng(location.lng());
                    setError(null);
                    if (onChange)
                        onChange({
                            address: result.formatted_address,
                            lat: location.lat(),
                            lng: location.lng(),
                        });
                } else {
                    setLat(null);
                    setLng(null);
                    setError("Alamat tidak ditemukan di Google Maps.");
                    if (onChange)
                        onChange({
                            address: inputAddress,
                            lat: null,
                            lng: null,
                        });
                }
            },
        );
    };

    // Fetch suggestions using Google Maps JS SDK AutocompleteService
    const fetchSuggestions = (input: string) => {
        setLoadingSuggestions(true);
        setSuggestions([]);
        if (!autocompleteServiceRef.current) {
            setLoadingSuggestions(false);
            return;
        }
        autocompleteServiceRef.current.getPlacePredictions(
            { input, componentRestrictions: { country: "id" } },
            (predictions: any[], status: any) => {
                if (status === "OK" && predictions) {
                    setSuggestions(predictions);
                } else {
                    setSuggestions([]);
                }
                setLoadingSuggestions(false);
            },
        );
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        setAddress(inputValue);
        setShowSuggestions(false);

        // Only reset lat/lng if address is fully removed (empty)
        if (inputValue === "") {
            setLat(null);
            setLng(null);
            if (onChange) {
                const result = { address: "", lat: null, lng: null };
                onChange(result);
            }
        } else {
            if (suggestionsTimeout.current)
                clearTimeout(suggestionsTimeout.current);
            if (inputValue.length > 3) {
                setShowSuggestions(true);
                suggestionsTimeout.current = setTimeout(() => {
                    fetchSuggestions(inputValue);
                }, 300);
            } else {
                setSuggestions([]);
                setShowSuggestions(false);
            }
            // Do not reset lat/lng unless address is empty
            if (onChange) {
                const result = { address: inputValue, lat, lng };
                onChange(result);
            }
        }
    };

    // When user clicks a suggestion, fill address and get lat/lng
    const handleSuggestionClick = (suggestion: any) => {
        setAddress(suggestion.description);
        setSuggestions([]);
        setShowSuggestions(false);
        // Only get longlat when suggestion is clicked
        if (!geocoderRef.current) return;
        geocoderRef.current.geocode(
            { placeId: suggestion.place_id },
            (results: any, status: any) => {
                if (status === "OK" && results && results.length > 0) {
                    const result = results[0];
                    const location = result.geometry.location;
                    setLat(location.lat());
                    setLng(location.lng());
                    setError(null);
                    const value = {
                        address: result.formatted_address,
                        lat: location.lat(),
                        lng: location.lng(),
                    };
                    if (onChange) onChange(value);
                } else {
                    setLat(null);
                    setLng(null);
                    setError("Alamat tidak ditemukan di Google Maps.");
                    const value = {
                        address: suggestion.description,
                        lat: null,
                        lng: null,
                    };
                    if (onChange) onChange(value);
                }
            },
        );
    };

    // Button handler to log current address and longlat
    const handleTestClick = () => {
        const result = { address, lat, lng };
        console.log("Test Return Value:", result);
        alert(`Address: ${address}\nLat: ${lat}\nLng: ${lng}`);
    };

    return (
        <div className="form-group m-0" style={{ position: "relative" }}>
            {label && (
                <label
                    className={`text-primary-tjsl fs-8 ${addClassLabel}`}
                    htmlFor={name}
                >
                    <span>{label}</span>
                    {required && <span style={{ color: "red" }}> *</span>}{" "}
                </label>
            )}
            <input
                type="text"
                className={classNames("form-control fs-9", className, {
                    "is-invalid": error,
                })}
                value={address}
                onChange={handleChange}
                placeholder={`Masukan alamat ${module}`}
                readOnly={readOnly}
                name={name}
                id={name}
                style={{ borderRadius: "8px" }}
                autoComplete="off"
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                onFocus={() => {
                    if (address.length > 3 && suggestions.length > 0)
                        setShowSuggestions(true);
                }}
            />
            {showSuggestions && suggestions.length > 0 && (
                <ul
                    style={{
                        position: "absolute",
                        zIndex: 1000,
                        background: "#fff",
                        width: "100%",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        marginTop: 2,
                        maxHeight: 200,
                        overflowY: "auto",
                        listStyle: "none",
                        padding: 0,
                    }}
                >
                    {suggestions.map((s, idx) => (
                        <li
                            key={s.place_id}
                            style={{
                                padding: "8px 12px",
                                cursor: "pointer",
                                borderBottom:
                                    idx !== suggestions.length - 1
                                        ? "1px solid #eee"
                                        : undefined,
                            }}
                            onMouseDown={() => handleSuggestionClick(s)}
                        >
                            {s.description}
                        </li>
                    ))}
                </ul>
            )}
            {error && (
                <div
                    className="invalid-feedback fs-10"
                    style={{ color: "red" }}
                >
                    {error}
                </div>
            )}
            <button
                type="button"
                className="btn btn-secondary mt-2"
                onClick={handleTestClick}
            >
                Test Return Value
            </button>
        </div>
    );
};
export default GoogleAddress;
