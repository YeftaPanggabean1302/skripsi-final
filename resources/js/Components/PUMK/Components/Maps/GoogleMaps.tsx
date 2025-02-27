import React, { useState } from "react";
import { AdvancedMarker } from "@vis.gl/react-google-maps";

interface GoogleMapsProps {
    googleMapsApiKey: string;
    activeMarker?: any;
}

const containerStyle = {
    width: "100%",
    height: "500px",
};

const center = {
    lat: -2.548926,
    lng: 118.0148634,
};

// Define markers with coordinates, names, and statuses
const markers = [
    {
        name: "Maluku Utara",
        coordinates: [127.5, 1.5],
        status: "-",
    },
    {
        name: "Nusa Tenggara Timur",
        coordinates: [123.0, -10.0],
        status: "-",
    },
    {
        name: "Sulawesi Utara",
        coordinates: [124.842, 1.5],
        status: "-",
    },
    {
        name: "Jawa Tengah",
        coordinates: [110.5, -7.0],
        status: "-",
    },
    {
        name: "Sumatera Utara",
        coordinates: [99.0, 2.0],
        status: "-",
    },
    {
        name: "Banten",
        coordinates: [106.0, -6.0],
        status: "-",
    },
    {
        name: "Maluku",
        coordinates: [128.0, -3.0],
        status: "-",
    },
    {
        name: "Kalimantan Selatan",
        coordinates: [115.5, -3.5],
        status: "-",
    },
    {
        name: "Jawa Barat",
        coordinates: [107.5, -7.0],
        status: "-",
    },
    {
        name: "Kepulauan Riau",
        coordinates: [104.5, 0.5],
        status: "-",
    },
    {
        name: "Kalimantan Tengah",
        coordinates: [113.5, -2.5],
        status: "-",
    },
    {
        name: "Nanggroe Aceh Darussalam",
        coordinates: [96.5, 4.5],
        status: "-",
    },
    {
        name: "DKI Jakarta",
        coordinates: [106.84513, -6.20876],
        status: "-",
    },
    {
        name: "Riau",
        coordinates: [102.5, 0.5],
        status: "-",
    },
    {
        name: "Sumatera Selatan",
        coordinates: [104.0, -3.0],
        status: "-",
    },
    {
        name: "Jawa Timur",
        coordinates: [112.5, -7.5],
        status: "-",
    },
    {
        name: "Kepulauan Bangka Belitung",
        coordinates: [106.0, -2.5],
        status: "-",
    },
    {
        name: "Kalimantan Timur",
        coordinates: [116.5, -1.5],
        status: "-",
    },
    {
        name: "Sulawesi Tengah",
        coordinates: [120.5, -1.0],
        status: "-",
    },
    {
        name: "DI Yogyakarta",
        coordinates: [110.3626, -7.7956],
        status: "-",
    },
    {
        name: "Sumatera Barat",
        coordinates: [100.5, -0.5],
        status: "-",
    },
    {
        name: "Bengkulu",
        coordinates: [102.3, -3.8],
        status: "-",
    },
    {
        name: "Kalimantan Barat",
        coordinates: [109.5, -0.5],
        status: "-",
    },
    {
        name: "Bali",
        coordinates: [115.1889, -8.4095],
        status: "-",
    },
    {
        name: "Sulawesi Tenggara",
        coordinates: [121.5, -4.0],
        status: "-",
    },
    {
        name: "Papua",
        coordinates: [140.0, -4.0],
        status: "-",
    },
    {
        name: "Gorontalo",
        coordinates: [123.1, 0.6],
        status: "-",
    },
    {
        name: "Lampung",
        coordinates: [105.5, -5.5],
        status: "-",
    },
    {
        name: "Sulawesi Selatan",
        coordinates: [119.5, -4.0],
        status: "-",
    },
    {
        name: "Papua Barat",
        coordinates: [132.0, -2.0],
        status: "-",
    },
    {
        name: "Jambi",
        coordinates: [103.6, -1.6],
        status: "-",
    },
    {
        name: "Nusa Tenggara Barat",
        coordinates: [116.0, -8.5],
        status: "-",
    },
    {
        name: "Sulawesi Barat",
        coordinates: [119.0, -2.5],
        status: "-",
    },
];

const GoogleMaps: React.FC<GoogleMapsProps> = ({
    googleMapsApiKey,
    activeMarker = [],
}) => {
    const [loading, setLoading] = useState(true);

    return (
        <div style={{ position: "relative" }}>
            {loading && (
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        backgroundColor: "white",
                    }}
                >
                    <i
                        className="fa fa-spinner fa-pulse fa-3x fa-fw"
                        style={{ color: "var(--primary-pumk)" }}
                    ></i>
                </div>
            )}
            <LoadScript
                googleMapsApiKey={googleMapsApiKey}
                onLoad={() => setLoading(false)}
            >
                <GoogleMap
                    mapContainerStyle={containerStyle}
                    center={center}
                    zoom={5}
                >
                    {activeMarker.length > 0 &&
                        markers.map((marker, index) => (
                            <AdvancedMarker
                                key={index}
                                position={{
                                    lat: marker.coordinates[1],
                                    lng: marker.coordinates[0],
                                }}
                            />
                        ))}
                </GoogleMap>
            </LoadScript>
        </div>
    );
};

export default GoogleMaps;
