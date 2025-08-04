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
        tanggal_surat: string;
        pks: number | string;
        dokuments: string[];
        tahun: string;
        status: {
            status: string;
        };
        proposal?: {
            id: number;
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
        ? `storage/tjsl/uploads/surat-pernyataan/${firstFileName}`
        : undefined;

    const dokumentAssesment = details.dokuments_assesment || [];
    const firstFileNameAssesment = dokumentAssesment[0];

    const refreshDetails = async () => {
        try {
            const res = await axios.post(
                `${EndPointRouteTJSL.SuratPernyataanRefreshDetail}/${details.id}`,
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
            header="Surat Pernyataan"
            title="Daftar Surat Pernyataan"
            secondTitle="Lihat Detil Surat Pernyataan"
            titleLinks={[`${RouteTJSL.SuratPernyataan}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Surat Pernyataan : </label>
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
                        {PermissionCheck([
                            PermissionTJSL.tjslSuratPernyataanChangePic,
                        ]) ? (
                            <>
                                {dokument.length > 0 && firstFileName && (
                                    <DownloadButton
                                        addClass="btn-sm"
                                        url={`${EndPointRouteTJSL.SuratPernyataanDownload}/${details.id}`}
                                    />
                                )}
                                <EditPicButton
                                    url={`${EndPointRouteTJSL.SuratPernyataanEditPic}/${details.id}`}
                                    picOptions={picOptions}
                                    onSuccess={refreshDetails}
                                    currentPic={details.users?.name}
                                    addClass="ml-1 btn-sm"
                                />
                            </>
                        ) : (
                            <>
                                {dokument.length > 0 && firstFileName && (
                                    <DownloadButton
                                        addClass="ml-1 btn-sm"
                                        url={`${EndPointRouteTJSL.SuratPernyataanDownload}/${details.id}`}
                                    />
                                )}
                                {PermissionCheck([
                                    PermissionTJSL.tjslSuratPernyataanEdit.toString(),
                                ]) && (
                                        <EditButton
                                            label={" Surat Pernyataan"}
                                            addClass="ml-2"
                                            url={`${RouteTJSL.EditSuratPernyataan}/${details.id}`}
                                        />
                                    )}

                                {PermissionCheck([
                                    PermissionTJSL.tjslSuratPernyataanDelete.toString(),
                                ]) && (
                                        <>
                                            {details.status?.status === "Draft" && (
                                                <DeleteButton
                                                    addClass="ml-1 btn-sm"
                                                    apiUrl={`${EndPointRouteTJSL.SuratPernyataanDelete}/${details.id}`}
                                                    redirectUrl={`${RouteTJSL.SuratPernyataan}`}
                                                />
                                            )}
                                        </>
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
                                        Detil Surat Pernyataan
                                    </b>
                                </label>
                            </div>
                            <VerticalTableTJSL
                                labels={[
                                    {
                                        label: "Tahun Penerimaan Bantuan",
                                        key: "tahun_penerimaan_bantuan",
                                    },
                                    {
                                        label: "Nomor Proposal",
                                        key: "no_proposal",
                                    },
                                    {
                                        label: "Nama Lembaga Penerima Bantuan",
                                        key: "nama_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "Alamat Lembaga Penerima Bantuan",
                                        key: "alamat_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "Nama File Assessment",
                                        key: "nama_file_assessment",
                                    },
                                    {
                                        label: "Nominal Yang Disetujui",
                                        key: "nominal_yang_disetujui",
                                    },
                                    {
                                        label: "Tanggal Assessment",
                                        key: "tanggal_assessment",
                                    },
                                    {
                                        label: "Tanggal Surat Pernyataan",
                                        key: "tanggal_surat_pernyataan",
                                    },
                                    { label: "PIC PT.SMI", key: "pic_pt_smi" },
                                    {
                                        label: "Diperlukan PKS",
                                        key: "diperlukan_pks",
                                    },
                                    {
                                        label: "File Surat Pernyataan",
                                        key: "dokument",
                                    },
                                ]}
                                data={{
                                    tahun_penerimaan_bantuan:
                                        details.tahun || "-",
                                    no_proposal:
                                        details.proposal?.no_proposal || "-",
                                    nama_lembaga_penerima_bantuan:
                                        details.proposal
                                            ?.lembaga_penerima_bantuan?.nama ||
                                        "-",
                                    alamat_lembaga_penerima_bantuan:
                                        details.proposal
                                            ?.lembaga_penerima_bantuan
                                            ?.alamat || "-",
                                    nama_file_assessment:
                                        firstFileNameAssesment || "-",
                                    nominal_yang_disetujui:
                                        details.proposal?.assessment
                                            ?.jumlah_bantuan_disetujui || 0,
                                    tanggal_assessment: details.proposal
                                        ?.assessment?.tanggal_assessment
                                        ? new Date(
                                            details.proposal.assessment.tanggal_assessment,
                                        ).toLocaleDateString("id-ID", {
                                            day: "2-digit",
                                            month: "2-digit",
                                            year: "numeric",
                                        })
                                        : "-",
                                    tanggal_surat_pernyataan:
                                        details.tanggal_surat
                                            ? new Date(
                                                details.tanggal_surat,
                                            ).toLocaleDateString("id-ID", {
                                                day: "2-digit",
                                                month: "2-digit",
                                                year: "numeric",
                                            })
                                            : "-",
                                    pic_pt_smi: details.users?.name || "-",
                                    diperlukan_pks:
                                        details.pks === "1"
                                            ? "Ya"
                                            : details.pks === "0"
                                                ? "Tidak"
                                                : "-",
                                    dokument:
                                        dokument.length > 0
                                            ? textDokument
                                            : "-",
                                }}
                                toCurrencyColumn={["nominal_yang_disetujui"]}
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
                        header={"Surat Pernyataan"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.SuratPernyataanHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
