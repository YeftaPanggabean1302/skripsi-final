import React, { useState, useEffect } from "react";
import {
    APIProvider,
    Map,
    AdvancedMarker,
    Pin,
    InfoWindow,
} from "@vis.gl/react-google-maps";
import Axios from "axios";
// import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { markers } from "./Markers";
import "../../../../../../public/pumk_resource/maps/GoogleMaps.css";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";

interface GoogleMapsTJSLProps {
    googleMapsApiKey: string;
    googleMapsId: string;
    activeMarker?: { name: string }[];
    customStyle?: React.CSSProperties;
}

const center = {
    lat: -2.548926,
    lng: 118.0148634,
};

const GoogleMapsTJSL: React.FC<GoogleMapsTJSLProps> = ({
    googleMapsApiKey,
    googleMapsId,
    activeMarker = [],
    customStyle,
}) => {
    const [infowindowOpen, setInfowindowOpen] = useState<number | null>(null);
    const [markerRefs, setMarkerRefs] = useState<any[]>([]);
    const [activeProvince, setActiveProvince] = useState<string | null>(null);
    const [infoWindowData, setInfoWindowData] = useState<any>(null);

    const handleMarkerClick = (index: number, name: string) => {
        setInfowindowOpen(index);
        setActiveProvince(name);
    };

    const addToRefs = (el: any) => {
        if (el && !markerRefs.includes(el)) {
            setMarkerRefs((prev) => [...prev, el]);
        }
    };

    const filteredMarkers =
        activeMarker && activeMarker.length
            ? markers.filter((marker) =>
                activeMarker.some((active) => active.name === marker.name),
            )
            : [];

    // Effect to fetch data when activeProvince changes
    useEffect(() => {
        let isMounted = true;
        if (activeProvince) {
            setInfoWindowData(null);
            const fetchinfoWindowData = async (name: string) => {
                try {
                    const response = await Axios.get(
                        `${EndPointRouteTJSL.DashboardPetaDetail}/${name}`,
                    );
                    if (isMounted) setInfoWindowData(response.data);
                } catch (error) {
                    if (isMounted) setInfoWindowData(null);
                }
            };
            fetchinfoWindowData(activeProvince);
        }
        return () => {
            isMounted = false;
        };
    }, [activeProvince]);

    return (
        <div style={{ position: "relative" }}>
            <APIProvider apiKey={googleMapsApiKey}>
                <Map
                    mapId={googleMapsId}
                    style={customStyle}
                    defaultZoom={5.2}
                    defaultCenter={center}
                    gestureHandling={"greedy"}
                    disableDefaultUI={true}
                >
                    {filteredMarkers.map((value, index) => (
                        <AdvancedMarker
                            key={index}
                            ref={addToRefs}
                            position={{
                                lat: value.coordinates[1],
                                lng: value.coordinates[0],
                            }}
                            onClick={() => handleMarkerClick(index, value.name)}
                        >
                            <Pin
                                background="var(--primary-tjsl)"
                                borderColor="var(--primary-tjsl)"
                                glyphColor="var(--white)"
                            />

                            {infowindowOpen === index && (
                                <InfoWindow
                                    minWidth={300}
                                    headerContent={value.name}
                                    style={{
                                        height: "220px",
                                        alignContent: infoWindowData
                                            ? "flex-start"
                                            : "center",
                                        backgroundColor: "#e6f0ff",
                                        textAlign: "center",
                                    }}
                                    children={
                                        infoWindowData ? ( // Check if data is available
                                            <>
                                                <p
                                                    style={{
                                                        marginBottom: "0.2em",
                                                        marginTop: "0.6em",
                                                    }}
                                                >
                                                    Total Kota / Kabupaten
                                                </p>
                                                <span
                                                    className="fs-5"
                                                    style={{
                                                        fontWeight: "400",
                                                        paddingBottom: "16px",
                                                    }}
                                                >
                                                    {infoWindowData.totalKabupatenKota ||
                                                        "0"}{" "}
                                                    Kabupaten / Kota
                                                </span>
                                                <p
                                                    style={{
                                                        marginBottom: "0.2em",
                                                        marginTop: "0.6em",
                                                    }}
                                                >
                                                    Total Lembaga Penerima Bantuan
                                                </p>
                                                <span
                                                    className="fs-5"
                                                    style={{
                                                        fontWeight: "400",
                                                        paddingBottom: "16px",
                                                    }}
                                                >
                                                    {infoWindowData.totalLembaga ||
                                                        "0"}{" "}
                                                    Lembaga Penerima Bantuan
                                                </span>
                                                <p
                                                    style={{
                                                        marginBottom: "0.2em",
                                                        marginTop: "0.6em",
                                                    }}
                                                >
                                                    Total Dana Bantuan
                                                </p>
                                                <span
                                                    className="fs-5"
                                                    style={{
                                                        fontWeight: "400",
                                                        paddingBottom: "16px",
                                                    }}
                                                >
                                                    Rp{" "}
                                                    {infoWindowData.jumlahDana ||
                                                        "0"}
                                                </span>
                                            </>
                                        ) : (
                                            <div className="text-center">
                                                <i
                                                    className="fa fa-spinner fa-pulse fa-3x fa-fw"
                                                    style={{
                                                        color: "#4a90e2",
                                                    }}
                                                ></i>
                                            </div>
                                        )
                                    }
                                    anchor={markerRefs[index]}
                                    onCloseClick={() => setInfowindowOpen(null)}
                                ></InfoWindow>
                            )}
                        </AdvancedMarker>
                    ))}
                </Map>
            </APIProvider>
        </div>
    );
};

export default GoogleMapsTJSL;
