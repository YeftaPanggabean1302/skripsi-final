import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import React, { useState } from "react";
import {
    ComposableMap,
    Geographies,
    Geography,
    Marker,
} from "react-simple-maps";

// URL to a TopoJSON file for Indonesia
const TOPO_JSON_URL = `${EndPointRoutePumk.MapsIndonesia}`;

interface MapsProps {
    mode?: string | number;
}

const Maps = ({ mode }: MapsProps) => {
    // State to track the hovered geography
    const [hovered, setHovered] = useState(null);

    // Define markers with coordinates, names, and statuses
    const markers = [
        {
            name: "Maluku Utara",
            coordinates: [127.5, 1.5],
            status: "completed",
        },
        {
            name: "Nusa Tenggara Timur",
            coordinates: [123.0, -10.0],
            status: "in-progress",
        },
        {
            name: "Sulawesi Utara",
            coordinates: [124.842, 1.5],
            status: "completed",
        },
        {
            name: "Jawa Tengah",
            coordinates: [110.5, -7.0],
            status: "in-progress",
        },
        {
            name: "Sumatera Utara",
            coordinates: [99.0, 2.0],
            status: "completed",
        },
        {
            name: "Banten",
            coordinates: [106.0, -6.0],
            status: "in-progress",
        },
        {
            name: "Maluku",
            coordinates: [128.0, -3.0],
            status: "completed",
        },
        {
            name: "Kalimantan Selatan",
            coordinates: [115.5, -3.5],
            status: "in-progress",
        },
        {
            name: "Jawa Barat",
            coordinates: [107.5, -7.0],
            status: "completed",
        },
        {
            name: "Kepulauan Riau",
            coordinates: [104.5, 0.5],
            status: "in-progress",
        },
        {
            name: "Kalimantan Tengah",
            coordinates: [113.5, -2.5],
            status: "completed",
        },
        {
            name: "Nanggroe Aceh Darussalam",
            coordinates: [96.5, 4.5],
            status: "in-progress",
        },
        {
            name: "DKI Jakarta",
            coordinates: [106.84513, -6.20876],
            status: "completed",
        },
        {
            name: "Riau",
            coordinates: [102.5, 0.5],
            status: "in-progress",
        },
        {
            name: "Sumatera Selatan",
            coordinates: [104.0, -3.0],
            status: "completed",
        },
        {
            name: "Jawa Timur",
            coordinates: [112.5, -7.5],
            status: "in-progress",
        },
        {
            name: "Kepulauan Bangka Belitung",
            coordinates: [106.0, -2.5],
            status: "completed",
        },
        {
            name: "Kalimantan Timur",
            coordinates: [116.5, -1.5],
            status: "in-progress",
        },
        {
            name: "Sulawesi Tengah",
            coordinates: [120.5, -1.0],
            status: "completed",
        },
        {
            name: "DI Yogyakarta",
            coordinates: [110.3626, -7.7956],
            status: "in-progress",
        },
        {
            name: "Sumatera Barat",
            coordinates: [100.5, -0.5],
            status: "completed",
        },
        {
            name: "Bengkulu",
            coordinates: [102.3, -3.8],
            status: "in-progress",
        },
        {
            name: "Kalimantan Barat",
            coordinates: [109.5, -0.5],
            status: "completed",
        },
        {
            name: "Bali",
            coordinates: [115.1889, -8.4095],
            status: "in-progress",
        },
        {
            name: "Sulawesi Tenggara",
            coordinates: [121.5, -4.0],
            status: "completed",
        },
        {
            name: "Papua",
            coordinates: [140.0, -4.0],
            status: "in-progress",
        },
        {
            name: "Gorontalo",
            coordinates: [123.1, 0.6],
            status: "completed",
        },
        {
            name: "Lampung",
            coordinates: [105.5, -5.5],
            status: "in-progress",
        },
        {
            name: "Sulawesi Selatan",
            coordinates: [119.5, -4.0],
            status: "completed",
        },
        {
            name: "Papua Barat",
            coordinates: [132.0, -2.0],
            status: "in-progress",
        },
        {
            name: "Jambi",
            coordinates: [103.6, -1.6],
            status: "completed",
        },
        {
            name: "Nusa Tenggara Barat",
            coordinates: [116.0, -8.5],
            status: "in-progress",
        },
        {
            name: "Sulawesi Barat",
            coordinates: [119.0, -2.5],
            status: "completed",
        },
    ];

    // Function to determine geography color based on hover state
    const getGeographyColor = (geo) => {
        if (hovered === geo.rsmKey) {
            return "#E9E9FF"; // Color when hovered
        }
        return "#7BA4E9"; // Default color
    };

    // Function to determine marker color based on status
    const getMarkerColor = (status) => {
        switch (status) {
            case "completed":
                return "#1EFF00"; // Green
            case "in-progress":
                return "#FF544D"; // Red
            default:
                return "#9E9E9E"; // Gray
        }
    };

    return (
        <>
            <div style={{ width: "100%" }}>
                <ComposableMap
                    projection="geoMercator"
                    projectionConfig={{
                        scale: 1000,
                        center: [106.84513, -6.20876],
                    }}
                    viewBox="190 40 800 360"
                >
                    <Geographies geography={TOPO_JSON_URL}>
                        {({ geographies }) =>
                            geographies.map((geo) => (
                                <Geography
                                    key={geo.rsmKey}
                                    geography={geo}
                                    fill={getGeographyColor(geo)}
                                    stroke="#6083bd"
                                    onMouseEnter={() => setHovered(geo.rsmKey)} // Set hovered geography
                                    onMouseLeave={() => setHovered(null)} // Reset hovered geography
                                />
                            ))
                        }
                    </Geographies>
                    {markers.map(({ name, coordinates, status }) => {
                        if (
                            status == "completed" &&
                            mode == "mayoritas_sudah_selesai"
                        ) {
                            return (
                                <Marker key={name} coordinates={coordinates}>
                                    <circle
                                        r={5}
                                        fill={getMarkerColor(status)}
                                    />
                                    <text
                                        textAnchor="middle"
                                        y={15}
                                        style={{
                                            fontFamily: "Arial",
                                            fontSize: 8,
                                        }}
                                    />
                                </Marker>
                            );
                        } else if (
                            status == "in-progress" &&
                            mode == "mayoritas_dalam_pembangunan"
                        ) {
                            return (
                                <Marker key={name} coordinates={coordinates}>
                                    <circle
                                        r={5}
                                        fill={getMarkerColor(status)}
                                    />
                                    <text
                                        textAnchor="middle"
                                        y={15}
                                        style={{
                                            fontFamily: "Arial",
                                            fontSize: 8,
                                        }}
                                    />
                                </Marker>
                            );
                        } else {
                            return (
                                <Marker key={name} coordinates={coordinates}>
                                    <circle
                                        r={5}
                                        fill={getMarkerColor(status)}
                                    />
                                    <text
                                        textAnchor="middle"
                                        y={15}
                                        style={{
                                            fontFamily: "Arial",
                                            fontSize: 8,
                                        }}
                                    />
                                </Marker>
                            );
                        }
                    })}
                </ComposableMap>
            </div>
        </>
    );
};
export default Maps;
