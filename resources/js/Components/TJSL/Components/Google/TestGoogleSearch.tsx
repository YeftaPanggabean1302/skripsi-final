import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

// Define region options and their corresponding search queries
const REGION_OPTIONS = [
    { label: "Sumatra", query: "Sumatra, Indonesia" },
    { label: "Jawa & Bali", query: "Jawa, Indonesia" }, // Bali included in Jawa for search
    { label: "Jabodetabek", query: "Jabodetabek, Indonesia" },
    { label: "Indonesia Tengah & Timur", query: "Indonesia Timur" }, // covers central & east
];

// Helper to extract provinces from Google Geocoding API response
function extractProvinces(results: any[]): string[] {
    const provinces = new Set<string>();
    results.forEach((result) => {
        result.address_components.forEach((comp: any) => {
            console.log(comp);

            if (comp.types.includes("administrative_area_level_1")) {
                provinces.add(comp.long_name);
            }
        });
    });
    return Array.from(provinces);
}

// Helper to map province to region based on REGION_OPTIONS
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
            "dki jakarta",
            "jawa barat",
            "jawa tengah",
            "d.i. yogyakarta",
            "jawa timur",
            "bali",
        ].some((prov) => provLower.includes(prov))
    ) {
        return "Jawa & Bali";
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

const GOOGLE_API_KEY = "AIzaSyDe4FsF5jvvgX_H7CfyN4BJDMBWcvBX3Yc"; // <-- Replace with your API key

const TestGoogleSearch: React.FC = () => {
    const [region, setRegion] = useState<string>("");
    const [provinces, setProvinces] = useState<string[]>([]);
    const [province, setProvince] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [address, setAddress] = useState<string>("");
    const [city, setCity] = useState<string>("");
    const [postalCode, setPostalCode] = useState<string>("");
    const [regionName, setRegionName] = useState<string>(""); // region from address
    const autocompleteRef = useRef<any>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Load Google Places script if not already loaded
        if (!(window as any).google) {
            const script = document.createElement("script");
            script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_API_KEY}&libraries=places`;
            script.async = true;
            script.onload = initAutocomplete;
            document.body.appendChild(script);
        } else {
            initAutocomplete();
        }
        // eslint-disable-next-line
    }, []);

    const initAutocomplete = () => {
        if (inputRef.current && (window as any).google) {
            autocompleteRef.current = new (
                window as any
            ).google.maps.places.Autocomplete(inputRef.current, {
                types: ["geocode"],
                componentRestrictions: { country: "id" },
            });
            autocompleteRef.current.addListener(
                "place_changed",
                handlePlaceSelect,
            );
        }
    };

    const handlePlaceSelect = () => {
        const place = autocompleteRef.current.getPlace();
        setAddress(place.formatted_address || "");
        let prov = "";
        let cty = "";
        let postal = "";
        if (place.address_components) {
            place.address_components.forEach((comp: any) => {
                if (comp.types.includes("administrative_area_level_1")) {
                    prov = comp.long_name;
                }
                if (
                    comp.types.includes("administrative_area_level_2") ||
                    comp.types.includes("locality")
                ) {
                    cty = comp.long_name;
                }
                if (comp.types.includes("postal_code")) {
                    postal = comp.long_name;
                }
            });
        }
        setProvince(prov);
        setCity(cty);
        setPostalCode(postal);
        setRegionName(mapProvinceToRegion(prov));
    };

    const handleRegionChange = async (
        e: React.ChangeEvent<HTMLSelectElement>,
    ) => {
        const selectedRegion = e.target.value;
        setRegion(selectedRegion);
        setProvince("");
        setProvinces([]);
        if (!selectedRegion) return;

        setLoading(true);
        try {
            const regionObj = REGION_OPTIONS.find(
                (r) => r.label === selectedRegion,
            );
            if (!regionObj) return;
            const response = await axios.get(
                `https://maps.googleapis.com/maps/api/geocode/json`,
                {
                    params: {
                        address: regionObj.query,
                        key: GOOGLE_API_KEY,
                        result_type: "administrative_area_level_1",
                    },
                },
            );
            const results = response.data.results || [];

            console.log(response.data);

            const provs = extractProvinces(results);
            setProvinces(provs);
        } catch (err) {
            setProvinces([]);
        }
        setLoading(false);
    };

    return (
        <div>
            <label>
                Region:
                <select value={region} onChange={handleRegionChange}>
                    <option value="">-- Select Region --</option>
                    {REGION_OPTIONS.map((r) => (
                        <option key={r.label} value={r.label}>
                            {r.label}
                        </option>
                    ))}
                </select>
            </label>
            <br />
            <label>
                Province:
                <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    disabled={!provinces.length || loading}
                >
                    <option value="">-- Select Province --</option>
                    {provinces.map((prov) => (
                        <option key={prov} value={prov}>
                            {prov}
                        </option>
                    ))}
                </select>
            </label>
            {loading && <div>Loading provinces...</div>}
            <div style={{ marginTop: 24 }}>
                <label>
                    Search Address:
                    <input
                        ref={inputRef}
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Type address..."
                        style={{ width: 1024, marginLeft: 8 }}
                    />
                </label>
                <div>
                    <strong>Province:</strong> {province || "-"}
                </div>
                <div>
                    <strong>City:</strong> {city || "-"}
                </div>
                <div>
                    <strong>Postal Code:</strong> {postalCode || "-"}
                </div>
                <div>
                    <strong>Region:</strong> {regionName || "-"}
                </div>
            </div>
        </div>
    );
};

export default TestGoogleSearch;
