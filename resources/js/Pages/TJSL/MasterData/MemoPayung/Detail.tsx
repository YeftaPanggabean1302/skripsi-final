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
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { toCapitalCase } from "@/Utils/string";
import { dateFormat } from "@/Utils/utils";
import React from "react";

interface DetailProps {
    details: {
        id: number;
        tahun: string;
        nomor_memo: string;
        perihal_memo: string;
        tanggal_memo: string;
        dokument: string;
        anggaran_program_tjsl: string | number;
        anggaran_program_bantuan_pumk: string | number;
        anggaran_program_bantuan_smi_berbagi: string | number;
        status: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    const dokument = JSON.parse(details.dokument);
    const textDokument = JSON.parse(details.dokument).join(",");
    const firstFileName = dokument[0];

    const pdfSource = `storage/tjsl/uploads/memo_payung_tjsl/${firstFileName}`;

    return (
        <MainTJSL
            header="Memo Payung"
            title="Daftar Memo Payung"
            secondTitle="Lihat Detil Memo Payung"
            titleLinks={[`${RouteTJSL.MemoPayung}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Memo Payung : </label>
                        {details.status == "Draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Selesai
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        {dokument.length > 0 && firstFileName && (
                            <DownloadButton
                                addClass="ml-2"
                                url={`${EndPointRouteTJSL.MemoPayungDownload}/${details.id}`}
                            />
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        {PermissionCheck([
                            PermissionTJSL.tjslMemoPayungEdit,
                        ]) && (
                                <>
                                    <EditButton
                                        label={" Memo Payung"}
                                        addClass="ml-2"
                                        url={`${RouteTJSL.EditMemoPayung}/${details.id}`}
                                    />
                                    {details.status == "Draft" && (
                                        <DeleteButton
                                            addClass="ml-2"
                                            apiUrl={`${RouteTJSL.DeleteMemoPayung}/${details.id}`}
                                            redirectUrl={RouteTJSL.MemoPayung}
                                        />
                                    )}
                                </>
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
                                        Detil Memo Payung
                                    </b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    { label: "Tahun Penyaluran", key: "tahun" },
                                    { label: "Nomor Memo", key: "nomor_memo" },
                                    {
                                        label: "Perihal Memo",
                                        key: "perihal_memo",
                                    },
                                    {
                                        label: "Tanggal Memo",
                                        key: "tanggal_memo",
                                    },
                                    { label: "File Memo", key: "dokument" },
                                ]}
                                data={{
                                    tahun: details.tahun,
                                    nomor_memo: details.nomor_memo,
                                    perihal_memo: details.perihal_memo,
                                    tanggal_memo: dateFormat(
                                        details.tanggal_memo,
                                    ),
                                    dokument:
                                        dokument.length > 0 ? textDokument : "",
                                }}
                            />
                            <CardNoHeader
                                addClassCard="shadow mb-0"
                                addStyle={{ backgroundColor: "#F9FBFE" }}
                            >
                                <TableDetailAnggaranMemoPayung
                                    formState={details}
                                    isDetail={true}
                                    addStyle={{
                                        tableLayout: "fixed",
                                    }}
                                ></TableDetailAnggaranMemoPayung>
                            </CardNoHeader>
                            {firstFileName && (
                                <>
                                    <div className="row justify-content-center">
                                        <div
                                            className="col-12 py-3 text-center"
                                            style={{ overflow: "hidden" }}
                                        >
                                            <svg
                                                width="100.5%"
                                                height="1" // Adjust height if needed
                                                viewBox="0 0 100 1" // Enhanced viewBox
                                                preserveAspectRatio="none" // Ensures the line stretches to fit the container
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <line
                                                    y1="0.5"
                                                    x2="100"
                                                    y2="0.5"
                                                    stroke="#C6C6C9"
                                                    stroke-dasharray="1 1"
                                                />
                                            </svg>
                                        </div>
                                    </div>
                                    <PdfPreview sourceFile={pdfSource} />
                                </>
                            )}
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Memo Payung"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.MemoPayungHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainTJSL>
    );
};

export default Detail;
