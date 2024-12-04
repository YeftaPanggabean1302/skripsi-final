import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import React from "react";
import {
    ComposableMap,
    Geographies,
    Geography,
    Marker,
} from "react-simple-maps";

// URL to a TopoJSON file for Indonesia
const TOPO_JSON_URL = `${EndPointRoutePumk.MapsIndonesia}`;

const Maps = () => {
    // Define markers with coordinates, names, and statuses
    const markers = [
        {
            name: "Jakarta",
            coordinates: [106.84513, -6.20876],
            status: "completed",
        },
        {
            name: "Surabaya",
            coordinates: [112.7521, -7.2575],
            status: "in-progress",
        },
        { name: "Medan", coordinates: [98.6869, 3.5952], status: "completed" },
        {
            name: "Bali",
            coordinates: [115.1889, -8.4095],
            status: "in-progress",
        },
        // Add more markers as needed
    ];

    // Function to determine marker color based on status
    const getMarkerColor = (status) => {
        switch (status) {
            case "completed":
                return "#4CAF50"; // Green
            case "in-progress":
                return "#FFEB3B"; // Yellow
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
                        scale: 550,
                        center: [106.84513, -6.20876],
                    }}
                >
                    <Geographies geography={TOPO_JSON_URL}>
                        {({ geographies }) =>
                            geographies.map((geo) => (
                                <Geography
                                    key={geo.rsmKey}
                                    geography={geo}
                                    fill="#EAEAEA"
                                    stroke="#FFFFFF"
                                />
                            ))
                        }
                    </Geographies>
                    {markers.map(({ name, coordinates, status }) => (
                        <Marker key={name} coordinates={coordinates}>
                            <circle r={8} fill={getMarkerColor(status)} />
                            <text
                                textAnchor="middle"
                                y={15}
                                style={{ fontFamily: "Arial", fontSize: 8 }}
                            >
                                {name}
                            </text>
                        </Marker>
                    ))}
                </ComposableMap>
            </div>
        </>
    );
};

export default Maps;
