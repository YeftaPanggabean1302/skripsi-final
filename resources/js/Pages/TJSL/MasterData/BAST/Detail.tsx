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
import DecisionButton from "@/Components/TJSL/Components/Buttons/DecisionButton";
import { usePage } from "@inertiajs/inertia-react";

interface DetailProps {
    details: {
        id: number;
        tanggal_surat: string;
        pks: number | string;
        dokuments: string[];
        tahun: string;
        program_kegiatan: string;
        tanggal_bast: string;
        status: {
            status: string;
        };
        proposal?: {
            id: number;
            tahun: string;
            no_proposal: string;
            program_kegiatan: string;
            lembaga_penerima_bantuan?: {
                id: number;
                nama: string;
                alamat: string;
            };
            assessment?: {
                id: number;
                jumlah_bantuan_disetujui: string;
                tanggal_assessment: string;
                tema?: {
                    tema: string;
                };
            };
        };
        users?: {
            id: number;
            name: string;
        };
        dokuments_assesment?: string[];
    };
    picOptions: any;
}

const Detail = () => {
    const { details: initialDetails, picOptions } = usePage()
        .props as any as DetailProps;

    const [details, setDetails] = useState(initialDetails);
    const dokument = details.dokuments || [];
    const textDokument = dokument.join(",");
    const firstFileName = dokument[0];
    const pdfSource = firstFileName
        ? `storage/tjsl/uploads/bast/${firstFileName}`
        : undefined;

    const dokumentAssesment = details.dokuments_assesment || [];
    const firstFileNameAssesment = dokumentAssesment[0];

    const refreshDetails = async () => {
        try {
            const res = await axios.post(
                `${EndPointRouteTJSL.BastRefreshDetail}/${details.id}`,
            );
            if (res.data) {
                setDetails(res.data.details);
            }
        } catch (e) {
            // Optionally handle error
        }
    };

    return (
        <MainTJSL
            header="BAST"
            title="Daftar BAST"
            secondTitle="Lihat Detil BAST"
            titleLinks={[`${RouteTJSL.Bast}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status BAST : </label>
                        {details.status?.status === "Draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-tjsl ml-2 btn-sm"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-tjsl ml-2 btn-sm"
                                style={{ pointerEvents: "none" }}
                            >
                                Selesai
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        {PermissionCheck([PermissionTJSL.tjslBastChangePic]) ? (
                            <>
                                {dokument.length > 0 && firstFileName && (
                                    <DownloadButton
                                        addClass="btn-sm"
                                        url={`${EndPointRouteTJSL.BastDownload}/${details.id}`}
                                    />
                                )}
                                <EditPicButton
                                    url={`${EndPointRouteTJSL.BastChangePic}/${details.id}`}
                                    picOptions={picOptions}
                                    onSuccess={refreshDetails}
                                    currentPic={details.users?.name}
                                    addClass="ml-1 btn-sm"
                                />
                                {PermissionCheck([
                                    PermissionTJSL.tjslBastApprove.toString(),
                                ]) && (
                                    <DecisionButton
                                        addClass="ml-2 btn-sm"
                                        url={`${RouteTJSL.DecisionBast}/${details.id}`}
                                    />
                                )}
                            </>
                        ) : (
                            <>
                                {dokument.length > 0 && firstFileName && (
                                    <DownloadButton
                                        addClass="ml-1 btn-sm"
                                        url={`${EndPointRouteTJSL.BastDownload}/${details.id}`}
                                    />
                                )}
                                {PermissionCheck([
                                    PermissionTJSL.tjslBastEdit.toString(),
                                ]) && (
                                    <EditButton
                                        label={" BAST"}
                                        addClass="ml-2"
                                        url={`${RouteTJSL.EditBast}/${details.id}`}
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
                                        Detil BAST
                                    </b>
                                </label>
                            </div>
                            <VerticalTableTJSL
                                labels={[
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun_penyaluran",
                                    },
                                    {
                                        label: "Nomor Proposal",
                                        key: "no_proposal",
                                    },
                                    {
                                        label: "Nama File Assessment",
                                        key: "nama_file_assessment",
                                    },
                                    {
                                        label: "Nilai Pencairan",
                                        key: "nilai_pencairan",
                                    },
                                    {
                                        label: "Nama Lembaga Penerima Bantuan",
                                        key: "nama_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "Sektor TJSL",
                                        key: "sektor_tjsl",
                                    },
                                    { label: "PIC PT.SMI", key: "pic_pt_smi" },
                                    {
                                        label: "Program Kegiatan",
                                        key: "program_kegiatan",
                                    },
                                    {
                                        label: "Tanggal BAST",
                                        key: "tanggal_bast",
                                    },
                                    {
                                        label: "File BAST",
                                        key: "dokument",
                                    },
                                ]}
                                data={{
                                    tahun_penyaluran:
                                        details.proposal?.tahun || "-",
                                    no_proposal:
                                        details.proposal?.no_proposal || "-",
                                    nama_file_assessment:
                                        firstFileNameAssesment || "-",
                                    nilai_pencairan:
                                        details.proposal?.assessment
                                            ?.jumlah_bantuan_disetujui || 0,
                                    nama_lembaga_penerima_bantuan:
                                        details.proposal
                                            ?.lembaga_penerima_bantuan?.nama ||
                                        "-",
                                    sektor_tjsl:
                                        details.proposal?.assessment?.tema
                                            ?.tema || "-",
                                    pic_pt_smi: details.users?.name || "-",
                                    program_kegiatan:
                                        details.proposal?.program_kegiatan ||
                                        "-",
                                    tanggal_bast: details.tanggal_bast
                                        ? new Date(
                                              details.tanggal_bast,
                                          ).toLocaleDateString("id-ID", {
                                              day: "2-digit",
                                              month: "2-digit",
                                              year: "numeric",
                                          })
                                        : "-",
                                    dokument:
                                        dokument.length > 0
                                            ? textDokument
                                            : "-",
                                }}
                                toCurrencyColumn={["nilai_pencairan"]}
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
                                                height="1"
                                                viewBox="0 0 100 1"
                                                preserveAspectRatio="none"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <line
                                                    y1="0.5"
                                                    x2="100"
                                                    y2="0.5"
                                                    stroke="#C6C6C9"
                                                    strokeDasharray="1 1"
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
                        header={"BAST"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.BastHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
