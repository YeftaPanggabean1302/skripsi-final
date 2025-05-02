import React, { useState } from "react";
import axios from "axios";

const REGION_OPTIONS = [
    {
        label: "Sumatra",
        query: "Sumatra, Indonesia",
        lat: -0.1433,
        long: 101.6241,
    },
    {
        label: "Jawa & Bali",
        query: "Jawa, Indonesia",
        lat: -7.2504,
        long: 112.7688,
    },
    {
        label: "Jabodetabek",
        query: "Jabodetabek, Indonesia",
        lat: -6.2,
        long: 106.8166,
    },
    {
        label: "Indonesia Tengah & Timur",
        query: "Indonesia Timur",
        lat: -2.5489,
        long: 118.0149,
    },
];

const GOOGLE_API_KEY = "AIzaSyDe4FsF5jvvgX_H7CfyN4BJDMBWcvBX3Yc"; // <-- Replace with your API key

function extractProvinces(results: any[]): string[] {
    const provinces = new Set<string>();
    results.forEach((result) => {
        result.address_components.forEach((comp: any) => {
            if (comp.types.includes("administrative_area_level_1")) {
                provinces.add(comp.long_name);
            }
        });
    });
    return Array.from(provinces);
}

const TestGoogleSearch2: React.FC = () => {
    const [region, setRegion] = useState<string>("");
    const [provinces, setProvinces] = useState<string[]>([]);
    const [province, setProvince] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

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

            console.log(response);

            const results = response.data.results || [];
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
        </div>
    );
};

export default TestGoogleSearch2;
