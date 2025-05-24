import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import PdfPreview from "@/Components/PUMK/Components/IFrame/PdfPreview";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import TableDetailAnggaranMemoPayung from "@/Components/TJSL/Components/Table/TableDetailAnggaranMemoPayung";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainTJSL from "@/Layouts/MainTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { toCapitalCase } from "@/Utils/string";
import { dateFormat } from "@/Utils/utils";
import React from "react";

interface DetailProps {
    data: {
        id: number;
        jenis_stakeholder: string;
        nama_pengusul: string;
        nama_narahubung: string;
        nomor_kontak_narahubung: string;
        email_narahubung: string;
    };
    canDelete?: boolean;
}

const Detail = ({ data, canDelete = true }: DetailProps) => {
    return (
        <MainTJSL
            header="Stakeholder"
            title="Daftar Stakeholder"
            secondTitle="Lihat Detil Stakeholder"
            titleLinks={[`${RouteTJSL.Stakeholder}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}></div>
                    <div className="col-6 d-flex justify-content-end">
                        <EditButton
                            label={" Stakeholder"}
                            addClass="ml-2"
                            url={`${RouteTJSL.EditStakeholder}/${data.id}`}
                        />
                        {canDelete && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${RouteTJSL.DeleteStakeholder}/${data.id}`}
                                redirectUrl={RouteTJSL.Stakeholder}
                            />
                        )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader>
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b style={{ color: "var(--blue-navtabs)" }}>
                                        Detil Stakeholder
                                    </b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Nama Stakeholder",
                                        key: "jenis_stakeholder",
                                    },
                                    {
                                        label: "Nama Pengusul",
                                        key: "nama_pengusul",
                                    },
                                    {
                                        label: "Nama Narahubung",
                                        key: "nama_narahubung",
                                    },
                                    {
                                        label: "Nomor Kontak Narahubung",
                                        key: "nomor_kontak_narahubung",
                                    },
                                    {
                                        label: "Email Narahubung",
                                        key: "email_narahubung",
                                    },
                                ]}
                                data={data}
                            />
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Stakeholder"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.StakeholderHistoryLog}/${data.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainTJSL>
    );
};

export default Detail;
