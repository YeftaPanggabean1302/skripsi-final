import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import React, { useEffect, useState } from "react";
import {
    ComposableMap,
    Geographies,
    Geography,
    Marker,
} from "react-simple-maps";
import { Tooltip } from "react-tooltip";
import "../../../../../../public/pumk_resource/maps/tooltip.css";
import Axios from "axios";

// URL to a TopoJSON file for Indonesia
const TOPO_JSON_URL = `${EndPointRoutePumk.MapsIndonesia}`;

interface MapsProps {
    existData?: any;
}

const Maps = ({ existData }: MapsProps) => {
    // State to track the hovered geography
    const [hovered, setHovered] = useState(null);
    const [tooltipData, setTooltipData] = useState(null);
    const [activeProvince, setActiveProvince] = useState(null);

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
        {
            name: "Sumatra",
            coordinates: [101.0, 0.0],
            status: "-",
        },
        {
            name: "Jawa dan Bali",
            coordinates: [(110.0 + 115.2) / 2, (-7.5 + -8.34) / 2],
            status: "-",
        },
        {
            name: "Jabodetabek",
            coordinates: [(106.5 + 107.0) / 2, (-6.3 + -6.5) / 2],
            status: "-",
        },
        {
            name: "Indonesia Tengah & Timur",
            coordinates: [(119.0 + 138.0) / 2, (-3.0 + -2.0) / 2],
            status: "-",
        }
    ];

    // Extract the names from the update array
    const namesToUpdate = existData.map((item) => item.name);

    // Update the markers array
    const updatedMarkers = markers.map((marker) => {
        if (namesToUpdate.includes(marker.name)) {
            return { ...marker, status: "completed" }; // Update status to "completed"
        }
        return marker; // Return the marker unchanged
    });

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

    // Effect to fetch data when activeProvince changes
    useEffect(() => {
        if (activeProvince) {
            // Restart data tooltip
            setTooltipData(null);

            const fetchTooltipData = async (name) => {
                try {
                    const response = await Axios.get(
                        `${EndPointRoutePumk.DasboardData}/${name}`,
                    ); // Adjust the URL as needed
                    setTooltipData(response.data); // Set the fetched data to state
                } catch (error) {
                    setTooltipData(null); // Reset tooltip data on error
                }
            };

            fetchTooltipData(activeProvince);
        }
    }, [activeProvince]);

    return (
        <>
            <div style={{ width: "100%" }}>
                <ComposableMap
                    projection="geoMercator"
                    projectionConfig={{
                        scale: 1000,
                        center: [106.84513, -6.20876],
                    }}
                    viewBox="170 80 850 310"
                >
                    <Geographies geography={TOPO_JSON_URL}>
                        {({ geographies }) =>
                            geographies.map((geo) => (
                                <Geography
                                    key={geo.rsmKey}
                                    geography={geo}
                                    fill={getGeographyColor(geo)}
                                    stroke="#6083bd"
                                    onMouseEnter={() => {
                                        setHovered(geo.rsmKey);
                                    }} // Set hovered geography
                                    onMouseLeave={() => setHovered(null)} // Reset hovered geography
                                />
                            ))
                        }
                    </Geographies>
                    {updatedMarkers
                        .filter(({ status }) => status === "completed")
                        .map(({ name, coordinates, status }) => (
                            // Only status completed is printed!

                            <Marker
                                key={name}
                                coordinates={coordinates}
                                data-tooltip-id="tooltip-maps"
                                data-name-province={name}
                                onClick={() => setActiveProvince(name)}
                            >
                                <circle r={5} fill={getMarkerColor(status)} />
                            </Marker>
                        ))}
                </ComposableMap>
                <Tooltip
                    arrowColor="transparent"
                    opacity={1}
                    id="tooltip-maps"
                    place="right-start"
                    openOnClick={true}
                    style={{
                        padding: "0px",
                        borderRadius: "10px",
                        backgroundColor: "#FFFFF",
                    }}
                    render={({ activeAnchor }) => (
                        <div className="container maps-tooltip">
                            <h1 style={{ marginBottom: "0.7em" }}>
                                Provinsi{" "}
                                {activeAnchor?.getAttribute(
                                    "data-name-province",
                                ) || ""}
                            </h1>
                            {tooltipData ? (
                                <>
                                    <p>Total Kota / Kabupaten Tersalurkan</p>
                                    <h2>
                                        {tooltipData.totalKota || "0"} Kabupaten
                                        Kota
                                    </h2>
                                    <p>Total Mitra Binaan</p>
                                    <h2>
                                        {tooltipData.totalMitra || "0"} Mitra
                                        Binaan
                                    </h2>
                                    <p>Jumlah Dana Tersalur</p>
                                    <h2>Rp {tooltipData.jumlahDana || "0"}</h2>
                                </>
                            ) : (
                                <i
                                    className="fa fa-spinner fa-pulse fa-5x fa-fw my-5"
                                    style={{
                                        color: "#4a90e2",
                                    }}
                                ></i>
                            )}
                        </div>
                    )}
                />
            </div>
        </>
    );
};
export default Maps;
