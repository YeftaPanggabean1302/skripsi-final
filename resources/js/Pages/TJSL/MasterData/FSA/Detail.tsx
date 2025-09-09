import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import PdfPreview from "@/Components/TJSL/Components/IFrame/PdfPreview";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { useState } from "react";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import axios from "axios";
import React from "react";
import EditPicButton from "@/Components/TJSL/Components/Buttons/EditPicButton";
import { usePage } from "@inertiajs/inertia-react";

interface DetailProps {
    details: {
        id: number;
        users: {
            name: string;
        };
        status: {
            status: string;
        };
        proposal: {
            tahun: string;
            no_proposal: string;
            lembaga_penerima_bantuan: {
                nama: string;
            };

            tema: {
                tema: string;
            };
        };
        tanggal_fsa: string;
        jumlah_bantuan_diajukan: string | number;
        tahapan: string;
        dokument: string;
        survei: number;
    };
}
const formatTanggalFSA = (tanggal: string | null | undefined) => {
    if (!tanggal) return "-";
    const parts = tanggal.split("-");
    if (parts.length !== 3) return tanggal;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

const Detail = () => {
    const { details: initialDetails, picOptions } = usePage().props as any as {
        details: DetailProps["details"];
        picOptions: any;
    };
    let dokument: string[] = [];

    const [details, setDetails] = React.useState(initialDetails);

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
    const pdfSource = `storage/tjsl/uploads/fsa/${firstFileName}`;
    const refreshDetails = async () => {
        try {
            const res = await axios.post(
                `${EndPointRouteTJSL.FSARefreshDetail}/${details.id}`,
            );

            // Inertia returns a full page, so extract the props
            if (res.data) {
                setDetails(res.data.details);
            }
        } catch (e) {
            // Optionally handle error
        }
    };
    return (
        <MainTJSL
            header="Form Screening Awal"
            title="Daftar Form Screening Awal"
            secondTitle="Lihat Detil Form Screening Awal"
            titleLinks={[`${RouteTJSL.FSA}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Form Screening Awal : </label>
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
                        {PermissionCheck([PermissionTJSL.tjslFsaChangePic]) ? (
                            <>
                                {/* Hanya tampil Edit PIC PT SMI dan Download jika ada file */}

                                {dokument.length > 0 && firstFileName && (
                                    <DownloadButton
                                        addClass="mr-2"
                                        url={`${EndPointRouteTJSL.FSADownload}/${details.id}`}
                                    />
                                )}
                                <EditPicButton
                                    url={`${EndPointRouteTJSL.FSAEditPic}/${details.id}`}
                                    picOptions={picOptions}
                                    onSuccess={refreshDetails}
                                    currentPic={details.users?.name}
                                />
                            </>
                        ) : (
                            <>
                                {/* Tampil Download, Edit, dan Delete jika ada file */}
                                {dokument.length > 0 && firstFileName && (
                                    <DownloadButton
                                        addClass="ml-2"
                                        url={`${EndPointRouteTJSL.FSADownload}/${details.id}`}
                                    />
                                )}
                                {PermissionCheck([
                                    PermissionTJSL.tjslFsaEdit.toString(),
                                ]) && (
                                    <EditButton
                                        label={" Form Screening Awal"}
                                        addClass="ml-2"
                                        url={`${RouteTJSL.EditFSA}/${details.id}`}
                                    />
                                )}

                                {PermissionCheck([
                                    PermissionTJSL.tjslFsaDelete.toString(),
                                ]) &&
                                    details.status?.status !== "Selesai" && (
                                        <DeleteButton
                                            addClass="ml-2"
                                            apiUrl={`${RouteTJSL.DeleteFSA}/${details.id}`}
                                            redirectUrl={`${RouteTJSL.FSA}`}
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
                                        color: "var(--primary-tjsl)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b style={{ color: "var(--blue-navtabs)" }}>
                                        Detil Form Screening Awal
                                    </b>
                                </label>
                            </div>
                            <VerticalTableTJSL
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
                                        key: "name",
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
                                    {
                                        label: "Survei",
                                        key: "survei",
                                    },
                                ]}
                                data={{
                                    tahun: details.proposal.tahun,
                                    no_proposal: details.proposal.no_proposal,
                                    nama_lembaga:
                                        details.proposal
                                            .lembaga_penerima_bantuan.nama,
                                    name: details.users.name,

                                    tanggal_fsa: formatTanggalFSA(
                                        details.tanggal_fsa,
                                    ),
                                    tema: details.proposal?.tema?.tema,
                                    jumlah_bantuan_diajukan:
                                        details.jumlah_bantuan_diajukan,
                                    tahapan: details.tahapan,
                                    dokument:
                                        dokument.length > 0 ? textDokument : "",
                                    survei:
                                        details.survei == 0
                                            ? "Tidak Survei"
                                            : "Survei",
                                }}
                                toCurrencyColumn={["jumlah_bantuan_diajukan"]}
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
                        header={"Form Screening Awal"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.FSAHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
