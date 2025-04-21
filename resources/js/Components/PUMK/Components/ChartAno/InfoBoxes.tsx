import { dateFormatMonth } from "@/Utils/utils";
import React from "react";
import InfoBox from "./InfoBox";
import { color } from "@amcharts/amcharts5";
// import "bootstrap/dist/css/bootstrap.min.css";x

interface InfoBoxProps {
    updateTerakhir: string;
    updateTerakhirBy?: string;
    tanggalMulai: string;
    tanggalMulaiBy?: string;
    tahapanTerkini: string;
    statusTerkini: string;
    isCollapseOpen?: boolean;
}

const InfoBoxes: React.FC<InfoBoxProps> = ({
    updateTerakhir,
    updateTerakhirBy = "",
    tanggalMulai,
    tanggalMulaiBy = "",
    tahapanTerkini,
    statusTerkini,
    isCollapseOpen = false,
}) => {
    return (
        <div className="m-4">
            <div className="row overflow-auto">
                <div className={isCollapseOpen ? `col-3` : `col-6`}>
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Tanggal Mulai"
                        value={
                            tanggalMulai ? dateFormatMonth(tanggalMulai) : "-"
                        }
                        addStyleIcon={{ color: "#FFFFFF" }}
                        addClassValue="fs-7 py-1 fw-bold"
                        addStyleValue={{ color: "#FFFFFF" }}
                        footer={tanggalMulaiBy ? `By ${tanggalMulaiBy}` : ``}
                        addStyleBox={{
                            height: "100px",
                            backgroundColor: "#29639D",
                            color: "#FFFFFF",
                            borderRadius: "8px",
                        }}
                        addStyleTitle={{ color: "#FFFFFF" }}
                        addClassTitle="fs-9"
                        addClassFooter="fs-9"
                    />
                </div>
                <div className={isCollapseOpen ? `col-3` : `col-6`}>
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Update Terakhir"
                        value={
                            updateTerakhir
                                ? dateFormatMonth(updateTerakhir)
                                : "-"
                        }
                        addStyleIcon={{ color: "#FFFFFF" }}
                        addClassValue="fs-7 py-1 fw-bold"
                        addStyleValue={{ color: "#FFFFFF" }}
                        footer={
                            updateTerakhirBy ? `By ${updateTerakhirBy}` : ``
                        }
                        addStyleBox={{
                            height: "100px",
                            backgroundColor: "#29639D",
                            color: "#FFFFFF",
                            borderRadius: "8px",
                        }}
                        addStyleTitle={{ color: "#FFFFFF" }}
                        addClassTitle="fs-9"
                        addClassFooter="fs-9"
                    />
                </div>
                {/* </div> */}
                {/* <div className="row d-flex flex-nowrap overflow-auto"> */}
                <div className={isCollapseOpen ? `col-3` : `col-6`}>
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Status Terkini"
                        value={statusTerkini}
                        addStyleIcon={{ color: "#FFFFFF" }}
                        addClassValue="fs-7 py-1 fw-bold"
                        addStyleValue={{ color: "#FFFFFF" }}
                        addStyleBox={{
                            height: "100px",
                            backgroundColor: "#29639D",
                            color: "#FFFFFF",
                            borderRadius: "8px",
                        }}
                        addStyleTitle={{ color: "#FFFFFF" }}
                        addClassTitle="fs-9"
                        addClassFooter="fs-9"
                    />
                </div>
                <div className={isCollapseOpen ? `col-3` : `col-6`}>
                    <InfoBox
                        icon="ti-bookmark-alt"
                        title="Tahapan Selanjutnya"
                        value={tahapanTerkini}
                        addStyleIcon={{ color: "#FFFFFF" }}
                        addClassValue="fs-7 py-1 fw-bold"
                        addStyleValue={{ color: "#FFFFFF" }}
                        addStyleBox={{
                            height: "100px",
                            backgroundColor: "#29639D",
                            color: "#FFFFFF",
                            borderRadius: "8px",
                        }}
                        addStyleTitle={{ color: "#FFFFFF" }}
                        addClassTitle="fs-9"
                        addClassFooter="fs-9"
                    />
                </div>
            </div>
        </div>
    );
};

export default InfoBoxes;
