import React, { useState, useEffect } from "react";
import {
    APIProvider,
    Map,
    AdvancedMarker,
    Pin,
    InfoWindow,
} from "@vis.gl/react-google-maps";
import Axios from "axios";
import Modal from "@/Components/TJSL/Components/Modal/Modal";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
// import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { markers } from "./MarkerProvinsi";
import "../../../../../../public/pumk_resource/maps/GoogleMapsTjsl.css";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { TabledataPetaDetailWilayah } from "@/Modules/TJSL/Data/Table";

interface GoogleMapsTJSLProps {
    googleMapsApiKey: string;
    googleMapsId: string;
    activeMarker?: { name: string }[];
    yearFilter?: number; // Added prop for year filter
    customStyle?: React.CSSProperties;
}

const center = {
    lat: -2.548926,
    lng: 118.0148634,
};

const GoogleMapsTJSL: React.FC<GoogleMapsTJSLProps> = ({
    googleMapsApiKey,
    googleMapsId,
    yearFilter,
    activeMarker = [],
    customStyle,
}) => {
    const [infowindowOpen, setInfowindowOpen] = useState<number | null>(null);
    const [markerRefs, setMarkerRefs] = useState<any[]>([]);
    const [activeProvince, setActiveProvince] = useState<string | null>(null);
    const [infoWindowData, setInfoWindowData] = useState<any>(null);

    // Added: modal state for "Lihat Detail"
    const [detailModalOpen, setDetailModalOpen] = useState<boolean>(false);
    const [detailModalData, setDetailModalData] = useState<any>(null);
    const [selectedDetail, setSelectedDetail] = useState<any>(null);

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
                        `${EndPointRouteTJSL.DashboardPetaDetail}`,
                        { params: { name: name, year: yearFilter } }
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

    // helper to open modal with current infoWindowData
    const openDetailModal = (point) => {
        setSelectedDetail(point);
        setDetailModalOpen(true);
    };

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
                                    // minWidth={350}
                                    headerContent={value.name}
                                    style={{
                                        height: "250px",
                                        alignContent: infoWindowData
                                            ? "flex-start"
                                            : "center",
                                        // backgroundColor: "#e6f0ff",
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

                                                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
                                                    <a
                                                        href={`#`}
                                                        onClick={() => openDetailModal(infoWindowData)}
                                                        rel="noopener noreferrer"
                                                        style={{
                                                            fontWeight: 500,
                                                            fontSize: "1rem",
                                                            position: "absolute",
                                                            right: "16px",
                                                            bottom: "16px",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: "8px",
                                                            color: "#000203ff",
                                                        }}
                                                    >
                                                        Lihat detail
                                                        <i className="fa fa-arrow-right" aria-hidden="true"></i>
                                                    </a>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="text-center" style={{ padding: 16 }}>
                                                <i
                                                    className="fa fa-spinner fa-pulse fa-3x fa-fw"
                                                    style={{
                                                        color: "#4a90e2",
                                                    }}
                                                ></i>
                                            </div>
                                        )
                                    }
                                    anchor={markerRefs[index] ?? undefined}
                                    onCloseClick={() => {
                                        setInfowindowOpen(null);
                                        setActiveProvince(null);
                                    }}
                                ></InfoWindow>
                            )}
                        </AdvancedMarker>
                    ))}
                </Map>
            </APIProvider>

            {/* Added: Modal for "Lihat Detail" */}
            {detailModalOpen && (
                <Modal
                    isOpen={detailModalOpen}
                    onClose={() => setDetailModalOpen(false)}
                    title={`List Detail Wilayah ${selectedDetail
                        ? selectedDetail.wilayah
                        : ""
                        }`}
                    addStyle={{ minWidth: "60vw", minHeight: "70vh" }}
                >
                    {/* <>  </> */}
                    <TableTJSL
                        linkAdd={``}
                        linkDetail={``}
                        columns={TabledataPetaDetailWilayah}
                        apiEndpoint={`${EndPointRouteTJSL.DashboardPetaDetailWilayah
                            }?wilayah=${selectedDetail ? selectedDetail.wilayahId : ""
                            }&year=${yearFilter}`}
                        showStatusFilter={false}
                        showYearFilter={false}
                        showSearch={false}
                        yearFormatColumn={[""]}
                        dateFormatColumn={[""]}
                        toCurrencyColumn={["jumlah_anggaran"]}
                        showButtonAdd={false}
                        filterShown={false}
                    />
                </Modal>
            )}
        </div>
    );
};

export default GoogleMapsTJSL;
