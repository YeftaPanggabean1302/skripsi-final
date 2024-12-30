import { dateFormatMonth } from "@/Utils/utils";
import React from "react";
import InfoBox from "./InfoBox";
// import "bootstrap/dist/css/bootstrap.min.css";x

interface InfoBoxProps {
    updateTerakhir: string;
    tanggalMulai: string;
    tahapanTerkini: string;
    statusTerkini: string;
}

const InfoBoxes: React.FC<InfoBoxProps> = ({
    updateTerakhir,
    tanggalMulai,
    tahapanTerkini,
    statusTerkini,
}) => {
    return (
        <div className="container my-4">
            <div className="row d-flex flex-nowrap overflow-auto">
                <div className="col-3">
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Update Terakhir"
                        value={
                            updateTerakhir
                                ? dateFormatMonth(updateTerakhir)
                                : "-"
                        }
                        addStyleIcon={{ color: "#6c757d" }}
                        addStyleValue={{ fontSize: "0.8rem" }}
                    />
                </div>
                <div className="col-3">
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Tanggal Mulai"
                        value={
                            tanggalMulai ? dateFormatMonth(tanggalMulai) : "-"
                        }
                        addStyleIcon={{ color: "#6c757d" }}
                        addStyleValue={{ fontSize: "0.8rem" }}
                    />
                </div>
                <div className="col-3">
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Tahapan Terkini"
                        value={tahapanTerkini}
                        addStyleIcon={{ color: "#6c757d" }}
                        addStyleValue={{ fontSize: "0.8rem" }}
                    />
                </div>
                <div className="col-3">
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Status Terkini"
                        value={statusTerkini}
                        addStyleIcon={{ color: "#6c757d" }}
                        addStyleValue={{ fontSize: "0.8rem" }}
                    />
                </div>
            </div>
        </div>
    );
};

export default InfoBoxes;
