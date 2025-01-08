import { dateFormatMonth } from "@/Utils/utils";
import React from "react";
import InfoBox from "./InfoBox";
// import "bootstrap/dist/css/bootstrap.min.css";x

interface InfoBoxProps {
    updateTerakhir: string;
    updateTerakhirBy?: string;
    tanggalMulai: string;
    tanggalMulaiBy?: string;
    tahapanTerkini: string;
    statusTerkini: string;
}

const InfoBoxes: React.FC<InfoBoxProps> = ({
    updateTerakhir,
    updateTerakhirBy = "",
    tanggalMulai,
    tanggalMulaiBy = "",
    tahapanTerkini,
    statusTerkini,
}) => {
    return (
        <div className="m-4">
            <div className="row d-flex flex-nowrap overflow-auto">
                <div className="col-3">
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Tanggal Mulai"
                        value={
                            tanggalMulai ? dateFormatMonth(tanggalMulai) : "-"
                        }
                        addStyleIcon={{ color: "#6c757d" }}
                        addClassValue="h5 py-2"
                        footer={tanggalMulaiBy ? `By ${tanggalMulaiBy}` : ``}
                        addStyleFooter={{ fontSize: "0.8rem" }}
                        addStyleBox={{ height: "15vh" }}
                        addStyleTitle={{ fontSize: "0.8rem" }}
                    />
                </div>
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
                        addClassValue="h5 py-2"
                        footer={
                            updateTerakhirBy ? `By ${updateTerakhirBy}` : ``
                        }
                        addStyleFooter={{ fontSize: "0.8rem" }}
                        addStyleBox={{ height: "15vh" }}
                        addStyleTitle={{ fontSize: "0.8rem" }}
                    />
                </div>
                <div className="col-3">
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Status Terkini"
                        value={statusTerkini}
                        addStyleIcon={{ color: "#6c757d" }}
                        addClassValue="h5 py-2"
                        addStyleBox={{ height: "15vh" }}
                        addStyleTitle={{ fontSize: "0.8rem" }}
                    />
                </div>
                <div className="col-3">
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Tahapan Selanjutnya"
                        value={tahapanTerkini}
                        addStyleIcon={{ color: "#6c757d" }}
                        addClassValue="h5 py-2"
                        addStyleBox={{ height: "15vh" }}
                        addStyleTitle={{ fontSize: "0.8rem" }}
                    />
                </div>
            </div>
        </div>
    );
};

export default InfoBoxes;
