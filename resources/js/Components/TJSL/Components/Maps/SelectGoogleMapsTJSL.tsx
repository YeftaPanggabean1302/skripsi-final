import React, { useState, useEffect, useRef } from "react";
import {
    APIProvider,
    Map,
    AdvancedMarker,
    useMap,
    useMapsLibrary,
} from "@vis.gl/react-google-maps";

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

export default function MapWithSearchAndDetails({ googleMapsApiKey, googleMapsId, onSelectLocation, locationValue }:
    { googleMapsApiKey: string; googleMapsId: string; onSelectLocation?: (data: any) => void; locationValue?: any }) {
    const [position, setPosition] = useState({ lat: -2.5489, lng: 118.0149 });
    const [selected, setSelected] = useState<string | null>(null);
    const [address, setAddress] = useState({ wilayah: "", provinsi: "", kabupaten: "", kodepos: "" });
    const apiKey = googleMapsApiKey;

    const handleMapClick = async (e: any) => {
        const lat = e.detail.latLng.lat;
        const lng = e.detail.latLng.lng;
        setPosition({ lat, lng });
        await reverseGeocode(lat, lng);
    };

    const reverseGeocode = async (lat: number, lng: number) => {
        const res = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}&language=id`
        );
        const data = await res.json();
        if (data.status === "OK") {
            const c = data.results[0].address_components;
            const provinsi = c.find((x) => x.types.includes("administrative_area_level_1"))?.long_name || "";
            const kabupaten = c.find((x) => x.types.includes("administrative_area_level_2"))?.long_name || "";
            const kodepos = c.find((x) => x.types.includes("postal_code"))?.long_name || "";
            const city = c.find((x) => x.types.includes("administrative_area_level_2"))?.long_name || "";
            // setAddress({ wilayah, provinsi, kabupaten, kodepos });
            setSelected(data.results[0].formatted_address);

            let wilayah = mapProvinceToRegion(city);

            if (wilayah === "") {
                wilayah = mapProvinceToRegion(provinsi);
            }

            onSelectLocation?.({
                lat,
                lng,
                wilayah,
                provinsi,
                kabupaten,
                kodepos,
                formattedAddress: data.results[0].formatted_address,
                placeId: data.results[0].place_id ?? null,
                city
            });
        }
    };

    useEffect(() => {
        // If initial locationValue provided, set position and address
        if (
            locationValue &&
            locationValue.lat !== undefined &&
            locationValue.lng !== undefined &&
            locationValue.lat !== "" &&
            locationValue.lng !== "" &&
            !Array.isArray(locationValue.lat) &&
            !Array.isArray(locationValue.lng)
        ) {
            const lat = parseFloat(locationValue.lat);
            const lng = parseFloat(locationValue.lng);

            setPosition({ lat, lng });
            reverseGeocode(lat, lng);
        }
    }, [locationValue]);

    // Single search box with Places Autocomplete
    const SearchControl: React.FC = () => {
        const map = useMap();
        const placesLib = useMapsLibrary("places") as any;
        const inputRef = useRef<HTMLInputElement | null>(null);

        useEffect(() => {
            if (!placesLib || !map || !inputRef.current) return;

            const ac = new placesLib.Autocomplete(inputRef.current, {
                fields: ["place_id", "geometry", "formatted_address", "address_components", "name"],
            });
            ac.bindTo("bounds", map);

            const listener = ac.addListener("place_changed", () => {
                const p = ac.getPlace();
                const geom = p?.geometry;
                if (!geom) return;

                const loc = geom.location;
                const lat = loc.lat();
                const lng = loc.lng();

                // Center/zoom map
                if (geom.viewport) {
                    map.fitBounds(geom.viewport);
                } else {
                    map.setCenter({ lat, lng });
                    map.setZoom(16);
                }

                setPosition({ lat, lng });
                setSelected(p?.formatted_address || p?.name || null);

                const c = p?.address_components || [];
                if (c.length) {
                    const provinsi = c.find((x: any) => x.types.includes("administrative_area_level_1"))?.long_name || "";
                    const kabupaten = c.find((x: any) => x.types.includes("administrative_area_level_2"))?.long_name || "";
                    const kodepos = c.find((x: any) => x.types.includes("postal_code"))?.long_name || "";
                    const city = c.find((x: any) => x.types.includes("administrative_area_level_2"))?.long_name || "";
                    let wilayah = mapProvinceToRegion(city);

                    if (wilayah === "") {
                        wilayah = mapProvinceToRegion(provinsi);
                    }

                    setAddress({ wilayah, provinsi, kabupaten, kodepos });

                    // NEW: notify parent from search selection
                    onSelectLocation?.({
                        lat,
                        lng,
                        wilayah,
                        provinsi,
                        kabupaten,
                        kodepos,
                        formattedAddress: p?.formatted_address || p?.name || "",
                        placeId: p?.place_id ?? null,
                    });
                } else {
                    // Fallback if components missing
                    reverseGeocode(lat, lng);
                }
            });

            return () => {
                google.maps.event.removeListener(listener);
            };
        }, [placesLib, map]);

        return (
            <div
                style={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    right: 8,
                    zIndex: 2,
                    display: "flex",
                    gap: 8,
                    background: "rgba(255,255,255,0.95)",
                    padding: 8,
                    borderRadius: 8,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                }}
            >
                <input
                    ref={inputRef}
                    placeholder="Search location"
                    style={{ flex: "1 1 320px", minWidth: 220, padding: 8 }}
                />
            </div>
        );
    };

    return (
        <APIProvider apiKey={apiKey} libraries={["places"]} language="id">
            <Map
                style={{ width: '100%', height: '500px', position: 'relative' }}
                defaultCenter={{ lat: -2.5489, lng: 118.0149 }} // Indonesia
                defaultZoom={5}
                gestureHandling="greedy"
                disableDefaultUI={false}
                mapId={googleMapsId}
                onClick={handleMapClick}
            >
                <SearchControl />
                <AdvancedMarker position={position} />
            </Map>
        </APIProvider>
    );
}
