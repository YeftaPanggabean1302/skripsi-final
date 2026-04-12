import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Axios from "axios";
import Modal from "@/Components/TJSL/Components/Modal/Modal";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { markers } from "./MarkerProvinsi";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { TabledataPetaDetailWilayah } from "@/Modules/TJSL/Data/Table";

interface LeafletMapTJSLProps {
    activeMarker?: { name: string }[];
    yearFilter?: number;
    customStyle?: React.CSSProperties;
}

// Komponen untuk fit bounds ketika marker berubah
const FitBounds: React.FC<{ markers: [number, number][] }> = ({ markers: pts }) => {
    const map = useMap();
    useEffect(() => {
        if (pts.length > 0) {
            // Indonesia center
        }
    }, [pts]);
    return null;
};

const LeafletMapTJSL: React.FC<LeafletMapTJSLProps> = ({
    activeMarker = [],
    yearFilter,
    customStyle,
}) => {
    const [activeProvince, setActiveProvince] = useState<string | null>(null);
    const [infoWindowData, setInfoWindowData] = useState<any>(null);
    const [openPopupName, setOpenPopupName] = useState<string | null>(null);
    const [detailModalOpen, setDetailModalOpen] = useState<boolean>(false);
    const [selectedDetail, setSelectedDetail] = useState<any>(null);

    const filteredMarkers =
        activeMarker && activeMarker.length
            ? markers.filter((marker) =>
                activeMarker.some((active) => active.name === marker.name)
            )
            : [];

    // Fetch info ketika klik marker
    const handleMarkerClick = (name: string) => {
        setOpenPopupName(name);
        setActiveProvince(name);
        setInfoWindowData(null);
    };

    useEffect(() => {
        let isMounted = true;
        if (activeProvince) {
            Axios.get(`${EndPointRouteTJSL.DashboardPetaDetail}`, {
                params: { name: activeProvince, year: yearFilter },
            })
                .then((res) => { if (isMounted) setInfoWindowData(res.data); })
                .catch(() => { if (isMounted) setInfoWindowData(null); });
        }
        return () => { isMounted = false; };
    }, [activeProvince]);

    const openDetailModal = (point: any) => {
        setSelectedDetail(point);
        setDetailModalOpen(true);
    };

    const mapHeight = customStyle?.height ?? "500px";

    return (
        <div style={{ position: "relative" }}>
            <MapContainer
                center={[-2.548926, 118.0148634]}
                zoom={5}
                style={{ width: "100%", height: mapHeight, ...customStyle, zIndex: 0 }}
                scrollWheelZoom={false}
                zoomControl={true}
                attributionControl={false}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                />

                {filteredMarkers.map((value, index) => (
                    <CircleMarker
                        key={index}
                        center={[value.coordinates[1], value.coordinates[0]]}
                        radius={12}
                        pathOptions={{
                            fillColor: "#2466AD",
                            color: "#fff",
                            weight: 2,
                            fillOpacity: 0.9,
                        }}
                        eventHandlers={{
                            click: () => handleMarkerClick(value.name),
                        }}
                    >
                        <Popup
                            eventHandlers={{
                                add: () => handleMarkerClick(value.name),
                                remove: () => {
                                    setOpenPopupName(null);
                                    setActiveProvince(null);
                                    setInfoWindowData(null);
                                },
                            }}
                        >
                            <div style={{ minWidth: 220 }}>
                                <strong style={{ fontSize: "1rem" }}>{value.name}</strong>

                                {infoWindowData && openPopupName === value.name ? (
                                    <div style={{ marginTop: 8 }}>
                                        <p style={{ margin: "4px 0" }}>
                                            <span style={{ color: "#666" }}>Total Kota/Kabupaten: </span>
                                            <b>{infoWindowData.totalKabupatenKota ?? "0"}</b>
                                        </p>
                                        <p style={{ margin: "4px 0" }}>
                                            <span style={{ color: "#666" }}>Total Lembaga Penerima: </span>
                                            <b>{infoWindowData.totalLembaga ?? "0"}</b>
                                        </p>
                                        <p style={{ margin: "4px 0" }}>
                                            <span style={{ color: "#666" }}>Total Dana Bantuan: </span>
                                            <b>Rp {infoWindowData.jumlahDana ?? "0"}</b>
                                        </p>
                                        <div style={{ marginTop: 10, textAlign: "right" }}>
                                            <a
                                                href="#"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    openDetailModal(infoWindowData);
                                                }}
                                                style={{ fontWeight: 500, color: "#2466AD" }}
                                            >
                                                Lihat detail &rarr;
                                            </a>
                                        </div>
                                    </div>
                                ) : (
                                    <div style={{ textAlign: "center", padding: "12px 0" }}>
                                        <i className="fa fa-spinner fa-pulse fa-2x fa-fw" style={{ color: "#2466AD" }} />
                                    </div>
                                )}
                            </div>
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>

            {detailModalOpen && (
                <Modal
                    isOpen={detailModalOpen}
                    onClose={() => setDetailModalOpen(false)}
                    title={`List Detail Wilayah ${selectedDetail ? selectedDetail.wilayah : ""}`}
                    addStyle={{ minWidth: "60vw", minHeight: "70vh" }}
                >
                    <TableTJSL
                        linkAdd={``}
                        linkDetail={``}
                        columns={TabledataPetaDetailWilayah}
                        apiEndpoint={`${EndPointRouteTJSL.DashboardPetaDetailWilayah}?wilayah=${selectedDetail ? selectedDetail.wilayah : ""}&year=${yearFilter}`}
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

export default LeafletMapTJSL;
