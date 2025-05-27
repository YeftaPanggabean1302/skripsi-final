import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import PdfPreview from "@/Components/PUMK/Components/IFrame/PdfPreview";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import TableDetailAnggaranMemoPayung from "@/Components/TJSL/Components/Table/TableDetailAnggaranMemoPayung";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { toCapitalCase } from "@/Utils/string";
import { dateFormat } from "@/Utils/utils";
import React from "react";

interface DetailProps {
    details: {
        id: number;
        status: {
            status: string;
        };
        proposal: {
            tahun: string;
            no_proposal: string;
            lembaga_penerima_bantuan: {
                nama: string;
                nama_pic: string;
            };
            tema: {
                tema: string;
            };
        };
        tanggal_fsa: string;
        //status_id: number;
        jumlah_bantuan_diajukan: string | number;
        tahapan: string;
        dokument: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    let dokument: string[] = [];
    if (details.dokument) {
        try {
            const parsed = JSON.parse(details.dokument);
            dokument = Array.isArray(parsed) ? parsed : [parsed];
        } catch {
            dokument = [details.dokument];
        }
    }
    const textDokument = dokument.join(",");
    const firstFileName = dokument[0];
    const pdfSource = `storage/tjsl/uploads/memo_payung_tjsl/${firstFileName}`;

    return (
        <MainTJSL
            header="Form Survey Awal"
            title="Detil Form Survey Awal"
            secondTitle="Lihat Detil Form Survey Awal"
            titleLinks={[`${RouteTJSL.FSA}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Form Survey Awal : </label>
                        {details.status?.status === "Draft" ? (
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
                        <DownloadButton
                            url={`${EndPointRouteTJSL.FSADownload}/${details.id}`}
                        />
                        <EditButton
                            label={" PIC PT.SMI"}
                            addClass="ml-2"
                            url={`${RouteTJSL.EditFSA}/${details.id}`}
                        />

                        <DeleteButton
                            addClass="ml-2"
                            apiUrl={`${RouteTJSL.DeleteFSA}/${details.id}`}
                            redirectUrl={RouteTJSL.FSA}
                        />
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
                                        Detil Form Survey Awal
                                    </b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Tahun Usulan Proposal",
                                        key: "tahun",
                                    },
                                    {
                                        label: "Nomor Proposal",
                                        key: "no_proposal",
                                    },
                                    {
                                        label: "Nama Lembaga Penerima Bantuan",
                                        key: "nama_lembaga",
                                    },
                                    {
                                        label: "Nama PIC PT.SMI",
                                        key: "nama_pic",
                                    },
                                    {
                                        label: "Tanggal FSA",
                                        key: "tanggal_fsa",
                                    },
                                    {
                                        label: "Sektor TJSL",
                                        key: "tema",
                                    },
                                    {
                                        label: "Jumlah Bantuan Yang Diajukan",
                                        key: "jumlah_bantuan_diajukan",
                                    },
                                    {
                                        label: "Tahapan",
                                        key: "tahapan",
                                    },
                                    {
                                        label: "Dokumen FSA",
                                        key: "dokument",
                                    },
                                ]}
                                data={{
                                    tahun: details.proposal.tahun,
                                    no_proposal: details.proposal.no_proposal,
                                    nama_lembaga:
                                        details.proposal
                                            .lembaga_penerima_bantuan.nama,
                                    nama_pic:
                                        details.proposal
                                            .lembaga_penerima_bantuan.nama_pic,

                                    tanggal_fsa: dateFormat(
                                        details.tanggal_fsa,
                                    ),
                                    tema: details.proposal?.tema?.tema,
                                    jumlah_bantuan_diajukan:
                                        details.jumlah_bantuan_diajukan,
                                    tahapan: details.tahapan,
                                    dokument:
                                        dokument.length > 0 ? textDokument : "",
                                }}
                            />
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
                        header={"Form Survey Awal"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.FSAHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
