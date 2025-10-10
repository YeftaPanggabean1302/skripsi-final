import classNames from "classnames";
import { isNull, max } from "lodash";
import React, { useEffect, useRef, useState } from "react";

interface GoogleAddressValue {
    address: string;
    lat: number | null;
    lng: number | null;
    province?: string;
    city?: string;
    wilayah?: string;
    postalCode?: string;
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
    maxLength?: number;
    minLength?: number;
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

function extractProvinceAndCity(address: string) {
    const parts = address.split(",");
    const trimmed = parts.map((p) => p.trim());
    let city = "";
    let province = "";
    if (trimmed.length >= 3) {
        city = trimmed[trimmed.length - 3] || "";
        province = trimmed[trimmed.length - 2] || "";
    }
    return { city, province };
}

function mapProvinceToRegion(province: string): string {
    if (!province) return "";
    const provLower = province.toLowerCase();
    if (
        ["jakarta", "bogor", "depok", "tangerang", "bekasi"].some((city) =>
            provLower.includes(city),
        )
    ) {
        return "Jabodetabek";
    }
    if (
        [
            "aceh",
            "sumatera utara",
            "sumatera barat",
            "riau",
            "kepulauan riau",
            "jambi",
            "bengkulu",
            "sumatera selatan",
            "kepulauan bangka belitung",
            "lampung",
        ].some((prov) => provLower.includes(prov))
    ) {
        return "Sumatra";
    }
    if (
        [
            "banten",
            "jawa barat",
            "jawa tengah",
            "daerah istimewa yogyakarta",
            "jawa timur",
            "bali",
        ].some((prov) => provLower.includes(prov))
    ) {
        return "Jawa dan Bali";
    }
    if (
        [
            "kalimantan barat",
            "kalimantan tengah",
            "kalimantan selatan",
            "kalimantan timur",
            "kalimantan utara",
            "sulawesi utara",
            "sulawesi tengah",
            "sulawesi selatan",
            "sulawesi tenggara",
            "gorontalo",
            "sulawesi barat",
            "ntb",
            "nusa tenggara barat",
            "ntt",
            "nusa tenggara timur",
            "maluku",
            "maluku utara",
            "papua",
            "papua barat",
        ].some((prov) => provLower.includes(prov))
    ) {
        return "Indonesia Tengah & Timur";
    }
    return "";
}

function extractPostalCode(addressComponents: any[]): string {
    const postal = addressComponents.find((comp) =>
        comp.types.includes("postal_code"),
    );
    return postal ? postal.long_name : "";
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
    maxLength = 50,
    minLength = 3,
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
            if (onChange)
                onChange({
                    address: "",
                    lat: null,
                    lng: null,
                    province: "",
                    city: "",
                    wilayah: "",
                    postalCode: "",
                });
            return;
        }
        if (!geocoderRef.current) return;
        geocoderRef.current.geocode(
            { address: inputAddress },
            (results: any, status: any) => {
                if (status === "OK" && results && results.length > 0) {
                    const result = results[0];
                    const location = result.geometry.location;
                    const { city, province } = extractProvinceAndCity(
                        result.formatted_address,
                    );
                    const wilayah = mapProvinceToRegion(province);
                    const postalCode = extractPostalCode(
                        result.address_components,
                    );

                    // update the visible address to Google's formatted address
                    setAddress(result.formatted_address);
                    setLat(location.lat());
                    setLng(location.lng());
                    setError(null);

                    // If postalCode is null or empty, set wilayah, province, city to null
                    const finalProvince = postalCode ? province : null;
                    const finalCity = postalCode ? city : null;
                    const finalWilayah = postalCode ? wilayah : null;
                    const finalPostalCode = postalCode || null;

                    if (onChange)
                        onChange({
                            address: result.formatted_address,
                            lat: location.lat(),
                            lng: location.lng(),
                            province: finalProvince,
                            city: finalCity,
                            wilayah: finalWilayah,
                            postalCode: finalPostalCode,
                        });
                } else {
                    setLat(null);
                    setLng(null);
                    setError("Alamat tidak ditemukan di Google Maps.");
                    // keep the typed address visible
                    setAddress(inputAddress);
                    if (onChange)
                        onChange({
                            address: inputAddress,
                            lat: null,
                            lng: null,
                            province: "",
                            city: "",
                            wilayah: "",
                            postalCode: "",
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

        if (inputValue === "") {
            setLat(null);
            setLng(null);
            if (onChange) {
                onChange({
                    address: "",
                    lat: null,
                    lng: null,
                    province: "",
                    city: "",
                    wilayah: "",
                    postalCode: "",
                });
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
            if (onChange) {
                const { city, province } = extractProvinceAndCity(inputValue);
                const wilayah = mapProvinceToRegion(province);

                onChange({
                    address: inputValue,
                    lat,
                    lng,
                    province,
                    city,
                    wilayah,
                    postalCode: "",
                });
            }
        }
    };

    // handle paste: wait briefly for pasted text to appear then geocode
    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        setTimeout(() => {
            const pasted = (e.target as HTMLInputElement).value;
            setAddress(pasted);
            // If there's a reasonably long address or contains commas, try geocoding
            if (pasted && (pasted.length > 10 || pasted.includes(","))) {
                lookupAddress(pasted);
            }
        }, 50);
    };

    // on blur: if user didn't pick a suggestion but provided a full-ish address, attempt geocode
    const handleBlur = () => {
        // hide suggestions shortly after
        setTimeout(() => setShowSuggestions(false), 200);
        if (address && (!lat || !lng)) {
            // attempt geocode to set province/city etc.
            lookupAddress(address);
        }
    };

    // When user clicks a suggestion, fill address and get lat/lng
    const handleSuggestionClick = (suggestion: any) => {
        setAddress(suggestion.description);
        setSuggestions([]);
        setShowSuggestions(false);
        if (!geocoderRef.current) return;
        geocoderRef.current.geocode(
            { placeId: suggestion.place_id },
            (results: any, status: any) => {
                if (status === "OK" && results && results.length > 0) {
                    const result = results[0];
                    const location = result.geometry.location;
                    const { city, province } = extractProvinceAndCity(
                        result.formatted_address,
                    );
                    const wilayah = mapProvinceToRegion(province);
                    const postalCode = extractPostalCode(
                        result.address_components,
                    );
                    setLat(location.lat());
                    setLng(location.lng());
                    setError(null);

                    // If postalCode is null or empty, set wilayah, province, city to null
                    const finalProvince = postalCode ? province : null;
                    const finalCity = postalCode ? city : null;
                    const finalWilayah = postalCode ? wilayah : null;
                    const finalPostalCode = postalCode || null;

                    const value = {
                        address: result.formatted_address,
                        lat: location.lat(),
                        lng: location.lng(),
                        province: finalProvince,
                        city: finalCity,
                        wilayah: finalWilayah,
                        postalCode: finalPostalCode,
                    };
                    if (onChange) onChange(value);
                } else {
                    setLat(null);
                    setLng(null);
                    setError("Alamat tidak ditemukan di Google Maps.");
                    const { city, province } = extractProvinceAndCity(
                        suggestion.description,
                    );
                    const wilayah = mapProvinceToRegion(province);
                    const value = {
                        address: suggestion.description,
                        lat: null,
                        lng: null,
                        province,
                        city,
                        wilayah,
                        postalCode: "",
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

    const updatedPlaceholder =
        !placeholder || placeholder.trim() === ""
            ? ""
            : maxLength
            ? `${placeholder} (max ${maxLength} characters)`
            : placeholder;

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
                onPaste={handlePaste}
                placeholder={updatedPlaceholder ?? `Masukan alamat ${module}`}
                readOnly={readOnly}
                name={name}
                id={name}
                style={{ borderRadius: "8px" }}
                autoComplete="off"
                onBlur={handleBlur}
                onFocus={() => {
                    if (address.length > 3 && suggestions.length > 0)
                        setShowSuggestions(true);
                }}
                maxLength={maxLength ? maxLength : undefined}
                minLength={minLength ? minLength : undefined}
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
        </div>
    );
};
export default GoogleAddress;
