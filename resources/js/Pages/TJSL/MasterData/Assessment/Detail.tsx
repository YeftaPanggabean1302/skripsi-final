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
import axios from "axios";
import React from "react";
import EditPicButton from "@/Components/TJSL/Components/Buttons/EditPicButton";
import { usePage } from "@inertiajs/inertia-react";

interface DetailProps {
    details: {
        id: number;
        tanggal_assessment: string;
        termin_pencairan: string;
        // Ganti images ke field yang benar jika perlu, misal: sdgs_id
        images?: string | number | number[];
        sdgs_id?: string | number | number[];
        memo_penyaluran_ke: string;
        jumlah_bantuan_disetujui: string | number;
        dokument: string;
        status: {
            status: string;
        };
        proposal: {
            tahun: string;
            no_proposal: string;
            program_kegiatan: string;
            jumlah_bantuan: string | number;
            lembaga_penerima_bantuan: {
                nama: string;
                alamat: string;
            };
            users: {
                name: string;
            };
            tema: {
                tema: string;
            };
        };
    };
    sdgs: Array<{ id: number; nama: string; image_url: string }>;
    picOptions: any;
}

const formatTanggalAssessment = (tanggal: string | null | undefined) => {
    if (!tanggal) return "-";
    const parts = tanggal.split("-");
    if (parts.length !== 3) return tanggal;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

const Detail = () => {
    const {
        details: initialDetails,
        picOptions,
        sdgs,
    } = usePage().props as any as DetailProps;
    let dokument: string[] = [];

    const [details, setDetails] = React.useState(initialDetails);
    const [showEditPic, setShowEditPic] = useState(false);
    const [namaPic, setNamaPic] = useState(details.proposal.users.name);
    const [loadingPic, setLoadingPic] = useState(false);
    const [errorPic, setErrorPic] = useState<string | null>(null);
    const [successPic, setSuccessPic] = useState<string | null>(null);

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
    const pdfSource = `storage/tjsl/uploads/assessment/${firstFileName}`;
    const refreshDetails = async () => {
        try {
            const res = await axios.post(
                `${EndPointRouteTJSL.FSARefreshDetail}/${details.id}`,
            );
            if (res.data) {
                setDetails(res.data.details);
            }
        } catch (e) {
            // Optionally handle error
        }
    };

    // SDGs display logic
    let sdgsDisplay: React.ReactNode = "-";
    // Ganti details.images ke details.sdgs_id jika field-nya sdgs_id
    const sdgsField = details.images ?? details.sdgs_id;
    if (sdgsField && sdgs) {
        let sdgsIds: number[] = [];
        if (Array.isArray(sdgsField)) {
            sdgsIds = sdgsField.map(Number);
        } else if (typeof sdgsField === "string" && sdgsField.includes("[")) {
            // If stored as JSON string array
            try {
                const arr = JSON.parse(sdgsField);
                if (Array.isArray(arr)) sdgsIds = arr.map(Number);
            } catch {
                sdgsIds = [Number(sdgsField)];
            }
        } else if (sdgsField) {
            sdgsIds = [Number(sdgsField)];
        }
        const sdgsList = sdgsIds
            .map((id) => sdgs.find((item) => item.id === id))
            .filter(Boolean);

        if (sdgsList.length > 0) {
            sdgsDisplay = (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {sdgsList.map((sdgs) => (
                        <span
                            key={sdgs!.id}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                marginRight: 8,
                            }}
                        >
                            <img
                                src={sdgs!.image_url}
                                alt={sdgs!.nama}
                                style={{
                                    width: 24,
                                    height: 24,
                                    marginRight: 4,
                                }}
                            />
                            {sdgs!.nama}
                        </span>
                    ))}
                </div>
            );
        }
    }
    // Debug log
    console.log("details.images", details.images);
    console.log("details.sdgs_id", details.sdgs_id);
    console.log("sdgs", sdgs);

    return (
        <MainTJSL
            header="Assessment"
            title="Daftar Assessment"
            secondTitle="Lihat Detil Assessment"
            titleLinks={[`${RouteTJSL.Assessment}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Assessment : </label>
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
                        <EditPicButton
                            url={`${EndPointRouteTJSL.AssessmentEditPic}/${details.id}`}
                            picOptions={picOptions}
                            onSuccess={refreshDetails}
                            currentPic={details.proposal.users.name}
                        />
                        <DownloadButton
                            addClass="ml-2"
                            url={`${EndPointRouteTJSL.AssessmentDownload}/${details.id}`}
                        />
                        <EditButton
                            label={" Assessment"}
                            addClass="ml-2"
                            url={`${RouteTJSL.EditAssessment}/${details.id}`}
                        />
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
                                        Detil Assessment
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
                                        label: "Tanggal Assessment",
                                        key: "tanggal_assessment",
                                    },
                                    {
                                        label: "Nama Lembaga Penerima Bantuan",
                                        key: "nama_lembaga",
                                    },
                                    {
                                        label: "Alamat Lembaga Penerima Bantuan",
                                        key: "alamat_lembaga",
                                    },
                                    { label: "Sektor TJSL", key: "tema" },
                                    {
                                        label: "Program Kegiatan",
                                        key: "program_kegiatan",
                                    },
                                    {
                                        label: "Jumlah Bantuan Yang Diajukan",
                                        key: "jumlah_bantuan_diajukan",
                                    },
                                    {
                                        label: "Jumlah Bantuan Yang Disetujui",
                                        key: "jumlah_bantuan_disetujui",
                                    },
                                    {
                                        label: "Termin Pencairan",
                                        key: "termin_pencairan",
                                    },
                                    { label: "SDGs", key: "sdgs" },
                                    {
                                        label: "Memo Penyaluran Ke-",
                                        key: "memo_penyaluran_ke",
                                    },
                                    { label: "PIC PT.SMI", key: "name" },
                                    {
                                        label: "File Assessment",
                                        key: "dokument",
                                    },
                                ]}
                                data={{
                                    tahun: details.proposal.tahun,
                                    no_proposal: details.proposal.no_proposal,
                                    nama_lembaga:
                                        details.proposal
                                            .lembaga_penerima_bantuan.nama,
                                    name: details.proposal.users.name,
                                    tanggal_assessment: formatTanggalAssessment(
                                        details.tanggal_assessment,
                                    ),
                                    alamat_lembaga:
                                        details.proposal
                                            .lembaga_penerima_bantuan.alamat,
                                    program_kegiatan:
                                        details.proposal.program_kegiatan,
                                    jumlah_bantuan_diajukan:
                                        details.proposal.jumlah_bantuan,
                                    termin_pencairan: details.termin_pencairan,
                                    sdgs: sdgsDisplay,
                                    memo_penyaluran_ke:
                                        details.memo_penyaluran_ke,
                                    tema: details.proposal?.tema?.tema,
                                    jumlah_bantuan_disetujui:
                                        details.jumlah_bantuan_disetujui,
                                    dokument:
                                        dokument.length > 0 ? textDokument : "",
                                }}
                                toCurrencyColumn={[
                                    "jumlah_bantuan_diajukan",
                                    "jumlah_bantuan_disetujui",
                                ]}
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
                        header={"Assessment"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.AssessmentHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
