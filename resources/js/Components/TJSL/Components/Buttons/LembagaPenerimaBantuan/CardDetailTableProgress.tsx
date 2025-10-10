import React from "react";
import CardChartProgress from "./CardChartProgress";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import ProgressTracker from "@/Components/TJSL/Components/Chart/ProgressTracker";
import Axios from "axios";
import VerticalTableTJSL from "@/Components/PUMK/Components/Table/VerticalTableTJSL";
import TableDetailFPKK from "@/Components/TJSL/Components/Table/FPKK/TableDetail";
import TableDetailSPMPUM from "@/Components/TJSL/Components/Table/SPM_PUM/TableDetail";

export interface CardDetailTableProgressItem {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    gradient: string;
}

interface CardDetailTableProgressProps {
    data?: CardDetailTableProgressItem[];
    onRefresh?: () => void;
    progressData?: TProgressData[];
    proposalId?: any; // Optional, if you need to pass a specific proposal ID
    proposal?: TDataProposal;
    onContentChange?: () => void; // notify parent when content height may change
}

interface TDataProposal {
    id: number;
    nama: string;
    status: string;
}

// use state to manage the progress data
interface TProgressData {
    progress: number;
    steps: { label: string; status: string; dokument?: any }[];
    tanggal_mulai: string;
    update_terakhir: string;
    tahapan_terkini: string;
    status_terkini: string;
    dokumentasi?: {
        fsa?: any;
        assessment?: any;
        suratPernyataan?: any;
        fpkk?: any;
        spmPum?: any;
        bast?: any;
    };
    steps_all?: any[];
}

interface SetDetailProgressOpen {
    type: string;
    title: string;
    download_url: string;
    className?: string;
    dokument?: any;
    data?: any;
    termin?: any;
    id?: any;
}

const CardDetailTableProgress: React.FC<CardDetailTableProgressProps> = ({
    data = [],
    onRefresh,
    proposalId,
    onContentChange,
}) => {
    const [progress, setProgress] = React.useState<TProgressData | null>(null);
    const [loading, setLoading] = React.useState(false);
    const [cardData, setCardData] = React.useState<
        CardDetailTableProgressItem[]
    >([]);
    const [isDetailOpen, setDetailOpen] = React.useState<
        SetDetailProgressOpen[]
    >([]);
    const [selectedStepIndex, setSelectedStepIndex] = React.useState<
        number | null
    >(null);
    const [loadingDetailOpen, setLoadingDetailOpen] = React.useState(false);

    const formatTanggal = (tanggal: string | null | undefined) => {
        if (!tanggal) return "-";
        const parts = tanggal.split("-");
        if (parts.length !== 3) return tanggal;
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    };

    // console.log(isDetailOpen);

    const sdgsFormat = (sdgs: any) => {
        // Check sdgs if any or not
        const list = Array.isArray(sdgs)
            ? sdgs
            : typeof sdgs === "object" && sdgs !== null
                ? Object.values(sdgs)
                : [];

        // Early return if empty
        if (list.length === 0) {
            return "-";
        }

        return (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {list.map((sdg: any) => (
                    <span
                        key={sdg?.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            marginRight: 8,
                        }}
                    >
                        <img
                            src={sdg?.image_url}
                            alt={sdg?.nama}
                            style={{
                                width: 24,
                                height: 24,
                                marginRight: 4,
                            }}
                        />
                        {sdg?.nama}
                    </span>
                ))}
            </div>
        );
    };

    const parsedMultipleFile = (file: any) => {
        if (!Array.isArray(file) || file.length === 0) {
            return "-";
        }

        return (
            <ul
                style={{
                    margin: 0,
                    paddingLeft: 20,
                }}
            >
                {file.map((item: string, idx: number) => (
                    <li key={idx}>{item}</li>
                ))}
            </ul>
        );
    };

    const formatDokument = (dokument: any) => {
        const dokFile = dokument || [];
        const parsedFile =
            typeof dokFile === "string" ? JSON.parse(dokFile) : dokFile;
        if (Array.isArray(parsedFile) && parsedFile.length > 0) {
            return (
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                    {parsedFile.map((item: string, idx: number) => (
                        <li key={idx}>{item}</li>
                    ))}
                </ul>
            );
        }
        return "-";
    };

    const fetchProgressData = async () => {
        setLoading(true);
        try {
            const res = await Axios.get(
                `${EndPointRouteTJSL.LembagaPenerimaGetProgressDokumentasiPenyaluran}/${proposalId.id}`,
            );
            if (res.data) {
                setProgress(res.data);
            }
            setLoading(false);
            onContentChange?.();
        } catch (e) {
            setProgress(null);
            setLoading(false);
            onContentChange?.();
        }
    };

    React.useEffect(() => {
        if (proposalId) {
            fetchProgressData();
        }
    }, [proposalId]);

    React.useEffect(() => {
        setCardData([
            {
                icon: (
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#405DE6"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <rect x="3" y="4" width="18" height="18" rx="4" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                ),
                title: progress?.tanggal_mulai || "27 September 2024",
                subtitle: "Tanggal Mulai",
                gradient: "linear-gradient(135deg, #5486CD 0%, #6633A5 100%)",
            },
            {
                icon: (
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#405DE6"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                    </svg>
                ),
                title: progress?.update_terakhir || "30 November 2024",
                subtitle: "Update Terakhir",
                gradient: "linear-gradient(135deg, #5486CD 0%, #6633A5 100%)",
            },
            {
                icon: (
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#2575fc"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="23 4 23 10 17 10" />
                        <polyline points="1 20 1 14 7 14" />
                        <path d="M3.51 9a9 9 0 0 1 14.13-3.36L23 10M1 14l5.36 5.36A9 9 0 0 0 20.49 15" />
                    </svg>
                ),
                title: progress?.tahapan_terkini || "Assessment",
                subtitle: "Tahapan Terkini",
                gradient: "linear-gradient(135deg, #5486CD 0%, #6633A5 100%)",
            },
            {
                icon: (
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#2575fc"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M9 5h6" />
                        <path d="M9 3h6" />
                        <rect x="4" y="7" width="16" height="13" rx="2" />
                        <path d="M8 11h8" />
                        <path d="M8 15h8" />
                    </svg>
                ),
                title: progress?.status_terkini || "-",
                subtitle: "Status Terkini",
                gradient: "linear-gradient(135deg, #5486CD 0%, #6633A5 100%)",
            },
        ]);
    }, [progress]);

    const handleCollapeButton = async (
        type: string,
        title = "",
        downloadUrl = "#",
        className = "",
        dokument = null,
        id = "",
        stepIndex?: number,
    ) => {
        setLoadingDetailOpen(true);
        setDetailOpen([]); // kosongkan setiap kali di klik
        setSelectedStepIndex(null);

        let fetchedData = null;
        try {
            const res = await Axios.post(
                `${EndPointRouteTJSL.LembagaPenerimaGetProgressDetail}`,
                { className: className, id: id },
            );
            if (res.data) {
                fetchedData = res.data;
            }
            setDetailOpen([
                {
                    type,
                    title,
                    download_url: downloadUrl,
                    className,
                    dokument,
                    data: fetchedData,
                },
            ]);
            setSelectedStepIndex(stepIndex);
        } catch {
            setDetailOpen([
                {
                    type,
                    title,
                    download_url: downloadUrl,
                    className,
                    dokument,
                    data: null,
                },
            ]);
            setSelectedStepIndex(null);
        } finally {
            setLoadingDetailOpen(false);
            onContentChange?.();
        }
    };

    React.useEffect(() => {
        if (!proposalId) {
            setProgress(null);
            setDetailOpen([]);
            setSelectedStepIndex(null);
            setLoading(false);
            setLoadingDetailOpen(false);
            onContentChange?.();
        }
    }, [proposalId]);

    // when detail sections or loading indicator change, notify parent to re-measure height
    React.useEffect(() => {
        onContentChange?.();
    }, [isDetailOpen, loadingDetailOpen, progress]);

    if (loading) {
        return (
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: 220,
                }}
            >
                <div
                    style={{
                        width: 48,
                        height: 48,
                        border: "6px solid #e3e6f0",
                        borderTop: "6px solid #405DE6",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite",
                    }}
                />
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div style={{ fontFamily: "Arial, sans-serif" }}>
            {/* Chart And Cards */}
            <div className="d-flex justify-content-between align-items-center">
                {/* Circular Progress */}
                <div
                    className="col-5 d-flex justify-content-center align-items-center"
                    style={{ width: "100%", marginLeft: "-15px" }}
                >
                    <CardChartProgress
                        progress={progress?.progress || 0}
                        size={100}
                        style={{ width: "100%", height: "auto", minWidth: 120 }}
                    />
                </div>

                {/* Info cards */}
                <div
                    className="col-7"
                    style={{ flexGrow: 1, marginRight: "20px" }}
                >
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 15,
                        }}
                    >
                        {cardData.map(
                            ({ icon, title, subtitle, gradient }, index) => (
                                <div
                                    key={index}
                                    style={{
                                        background: gradient,
                                        color: "white",
                                        borderRadius: 12,
                                        padding: 28,
                                        display: "flex",
                                        gap: 10,
                                        alignItems: "center",
                                        boxShadow:
                                            "0 4px 10px rgba(0,0,0,0.15)",
                                    }}
                                >
                                    <div
                                        style={{
                                            fontSize: 28,
                                            backgroundColor: "white",
                                            borderRadius: "5px",
                                            width: "44px",
                                            height: "44px",
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                        }}
                                        aria-label="icon"
                                    >
                                        {icon}
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                fontWeight: "bold",
                                                fontSize: 15,
                                                lineHeight: 1.2,
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {title}
                                        </div>
                                        <div
                                            style={{
                                                fontSize: 12,
                                                opacity: 0.8,
                                                marginTop: 4,
                                                fontWeight: "normal",
                                            }}
                                        >
                                            {subtitle}
                                        </div>
                                    </div>
                                </div>
                            ),
                        )}
                    </div>
                </div>
            </div>

            {/* Progress Tracker */}
            <div>
                <div
                    className="mt-3 p-3"
                    style={{
                        width: "100%",
                        boxShadow:
                            "rgb(224, 224, 224) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 8px 24px",
                        borderRadius: "12px",
                        background: "#fff",
                    }}
                >
                    <ProgressTracker
                        steps={progress?.steps_all}
                        handleCollapseButton={(
                            type,
                            title,
                            download_url,
                            className,
                            dokumen,
                            id,
                            stepIndex,
                        ) =>
                            handleCollapeButton(
                                type,
                                title,
                                download_url,
                                className,
                                dokumen,
                                id,
                                stepIndex,
                            )
                        }
                        selectedStepIndex={selectedStepIndex}
                    />
                    {/* Loading spinner untuk detail open */}
                    {loadingDetailOpen && (
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                minHeight: 80,
                            }}
                        >
                            <div
                                style={{
                                    width: 32,
                                    height: 32,
                                    border: "4px solid #e3e6f0",
                                    borderTop: "4px solid #405DE6",
                                    borderRadius: "50%",
                                    animation: "spin 1s linear infinite",
                                }}
                            />
                            <style>{`
                                @keyframes spin {
                                    0% { transform: rotate(0deg); }
                                    100% { transform: rotate(360deg); }
                                }
                            `}</style>
                        </div>
                    )}

                    {/* Detail Dokument Penyalur Section */}
                    {isDetailOpen.length > 0 && (
                        <div
                            className="mt-3"
                            style={{
                                maxHeight: 660,
                                overflowY: "auto",
                                paddingRight: 8,
                            }}
                        >
                            {isDetailOpen[0] &&
                                isDetailOpen[0].className === "fsa" && (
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
                                        ]}
                                        data={{
                                            tahun: isDetailOpen[0]?.data
                                                ?.proposal?.tahun,
                                            no_proposal:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.no_proposal,
                                            nama_lembaga:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.lembaga_penerima_bantuan
                                                    ?.nama,
                                            name: isDetailOpen[0]?.data?.users
                                                ?.name,

                                            tanggal_fsa: formatTanggal(
                                                isDetailOpen[0]?.data
                                                    ?.tanggal_fsa,
                                            ),
                                            tema: isDetailOpen[0]?.data
                                                ?.proposal?.tema?.tema,
                                            jumlah_bantuan_diajukan:
                                                isDetailOpen[0]?.data
                                                    ?.jumlah_bantuan_diajukan,
                                            tahapan:
                                                isDetailOpen[0]?.data?.tahapan,
                                            dokument:
                                                formatDokument(
                                                    isDetailOpen[0]?.data
                                                        ?.dokument,
                                                ) || "-",
                                        }}
                                        toCurrencyColumn={[
                                            "jumlah_bantuan_diajukan",
                                        ]}
                                    />
                                )}

                            {isDetailOpen[0] &&
                                isDetailOpen[0].className === "assessment" && (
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
                                                label: "Nama File Assessment",
                                                key: "file_assessment",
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
                                            {
                                                label: "Sektor TJSL",
                                                key: "tema",
                                            },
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
                                            {
                                                label: "PIC PT.SMI",
                                                key: "name",
                                            },
                                            {
                                                label: "File Assessment",
                                                key: "dokument",
                                            },
                                        ]}
                                        data={{
                                            tahun:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.tahun || "-",
                                            no_proposal:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.no_proposal || "-",
                                            nama_lembaga:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.lembaga_penerima_bantuan
                                                    ?.nama || "-",
                                            name:
                                                isDetailOpen[0]?.data?.users
                                                    ?.name || "-",
                                            tanggal_assessment: formatTanggal(
                                                isDetailOpen[0]?.data
                                                    ?.tanggal_assessment,
                                            ),
                                            file_assessment:
                                                isDetailOpen[0]?.data
                                                    ?.nama_file || "-",
                                            alamat_lembaga:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.lembaga_penerima_bantuan
                                                    ?.alamat || "-",
                                            program_kegiatan:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.program_kegiatan || "-",
                                            jumlah_bantuan_diajukan:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.jumlah_bantuan || 0,
                                            termin_pencairan:
                                                isDetailOpen[0]?.data
                                                    ?.termin_pencairan ?? "-",
                                            sdgs: sdgsFormat(
                                                isDetailOpen[0]?.data?.sdgs,
                                            ),
                                            memo_penyaluran_ke:
                                                isDetailOpen[0]?.data
                                                    ?.memo_penyaluran_ke ?? "-",
                                            tema:
                                                isDetailOpen[0]?.data?.tema
                                                    ?.tema || "-",
                                            jumlah_bantuan_disetujui:
                                                isDetailOpen[0]?.data
                                                    ?.jumlah_bantuan_disetujui ??
                                                0,
                                            dokument:
                                                formatDokument(
                                                    isDetailOpen[0]?.data
                                                        ?.dokument,
                                                ) || "-",
                                        }}
                                        toCurrencyColumn={[
                                            "jumlah_bantuan_diajukan",
                                            "jumlah_bantuan_disetujui",
                                        ]}
                                    />
                                )}

                            {isDetailOpen[0] &&
                                isDetailOpen[0].className ===
                                "surat-pernyataan" && (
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
                                            {
                                                label: "PIC PT.SMI",
                                                key: "pic_pt_smi",
                                            },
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
                                                isDetailOpen[0]?.data?.tahun ||
                                                "-",
                                            no_proposal:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.no_proposal || "-",
                                            nama_lembaga_penerima_bantuan:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.lembaga_penerima_bantuan
                                                    ?.nama || "-",
                                            alamat_lembaga_penerima_bantuan:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.lembaga_penerima_bantuan
                                                    ?.alamat || "-",
                                            nama_file_assessment:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.assessment?.nama_file ||
                                                "-",
                                            nominal_yang_disetujui:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.assessment
                                                    ?.jumlah_bantuan_disetujui ||
                                                0,
                                            tanggal_assessment: isDetailOpen[0]
                                                ?.data?.proposal?.assessment
                                                ?.tanggal_assessment
                                                ? new Date(
                                                    isDetailOpen[0]?.data?.proposal.assessment.tanggal_assessment,
                                                ).toLocaleDateString(
                                                    "id-ID",
                                                    {
                                                        day: "2-digit",
                                                        month: "2-digit",
                                                        year: "numeric",
                                                    },
                                                )
                                                : "-",
                                            tanggal_surat_pernyataan:
                                                isDetailOpen[0]?.data
                                                    ?.tanggal_surat
                                                    ? new Date(
                                                        isDetailOpen[0]?.data?.tanggal_surat,
                                                    ).toLocaleDateString(
                                                        "id-ID",
                                                        {
                                                            day: "2-digit",
                                                            month: "2-digit",
                                                            year: "numeric",
                                                        },
                                                    )
                                                    : "-",
                                            pic_pt_smi:
                                                isDetailOpen[0]?.data?.users
                                                    ?.name || "-",
                                            diperlukan_pks:
                                                isDetailOpen[0]?.data?.pks ===
                                                    "1"
                                                    ? "Ya"
                                                    : isDetailOpen[0]?.data
                                                        ?.pks === "0"
                                                        ? "Tidak"
                                                        : "-",
                                            dokument:
                                                formatDokument(
                                                    isDetailOpen[0]?.data
                                                        ?.dokument,
                                                ) || "-",
                                        }}
                                        toCurrencyColumn={[
                                            "nominal_yang_disetujui",
                                        ]}
                                    />
                                )}

                            {/* On PKS Section */}

                            {/* Section 1 */}
                            {isDetailOpen[0] &&
                                isDetailOpen[0].className === "pks" &&
                                isDetailOpen[0]?.data?.id !== null && (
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
                                                label: "Nama File Assessment",
                                                key: "nama_file_assessment",
                                            },
                                            {
                                                label: "Sektor TJSL",
                                                key: "sektor_tjsl",
                                            },
                                            {
                                                label: "Program Kegiatan",
                                                key: "program_kegiatan",
                                            },
                                            {
                                                label: "Nominal Bantuan",
                                                key: "nominal_bantuan",
                                            },
                                            {
                                                label: "Nomor PKS",
                                                key: "nomor_pks",
                                            },
                                            {
                                                label: "Tanggal PKS",
                                                key: "tanggal_pks",
                                            },
                                            {
                                                label: "PIC PT.SMI",
                                                key: "pic_pt_smi",
                                            },
                                            {
                                                label: "File Legal Review",
                                                key: "file_legal_review",
                                            },
                                            {
                                                label: "File PKS",
                                                key: "file_pks",
                                            },
                                        ]}
                                        data={{
                                            tahun_penerimaan_bantuan:
                                                isDetailOpen[0]?.data
                                                    ?.surat_pernyataan?.tahun ||
                                                "-",
                                            no_proposal:
                                                isDetailOpen[0]?.data
                                                    ?.surat_pernyataan?.proposal
                                                    ?.no_proposal || "-",
                                            nama_lembaga_penerima_bantuan:
                                                isDetailOpen[0]?.data
                                                    ?.surat_pernyataan?.proposal
                                                    ?.lembaga_penerima_bantuan
                                                    ?.nama || "-",
                                            nama_file_assessment:
                                                isDetailOpen[0]?.data
                                                    ?.nama_file_assessment ||
                                                "-",
                                            sektor_tjsl:
                                                isDetailOpen[0]?.data
                                                    ?.surat_pernyataan?.proposal
                                                    ?.assessment?.tema?.tema ||
                                                "-",
                                            program_kegiatan:
                                                isDetailOpen[0]?.data
                                                    ?.surat_pernyataan?.proposal
                                                    ?.program_kegiatan || "-",
                                            nominal_bantuan:
                                                isDetailOpen[0]?.data
                                                    ?.surat_pernyataan?.proposal
                                                    ?.assessment
                                                    ?.jumlah_bantuan_disetujui ||
                                                0,
                                            nomor_pks:
                                                isDetailOpen[0]?.data
                                                    ?.nomor_pks || "-",
                                            tanggal_pks: isDetailOpen[0]?.data
                                                ?.tanggal
                                                ? new Date(
                                                    isDetailOpen[0]?.data?.tanggal,
                                                ).toLocaleDateString(
                                                    "id-ID",
                                                    {
                                                        day: "2-digit",
                                                        month: "2-digit",
                                                        year: "numeric",
                                                    },
                                                )
                                                : "-",
                                            pic_pt_smi:
                                                isDetailOpen[0]?.data
                                                    ?.surat_pernyataan?.users
                                                    ?.name || "-",
                                            file_legal_review:
                                                parsedMultipleFile(
                                                    isDetailOpen[0]?.data
                                                        ?.file_legal_review,
                                                ) || [],
                                            file_pks:
                                                parsedMultipleFile(
                                                    isDetailOpen[0]?.data
                                                        ?.file_pks,
                                                ) || [],
                                        }}
                                        toCurrencyColumn={["nominal_bantuan"]}
                                    />
                                )}

                            {/* Section 2 */}
                            {isDetailOpen[0] &&
                                isDetailOpen[0].className === "pks" &&
                                isDetailOpen[0]?.data?.id === null && (
                                    <>
                                        <div
                                            style={{
                                                display: "flex",
                                                flexDirection: "column",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                paddingTop: 10,
                                                paddingBottom: 10,
                                            }}
                                        >
                                            <img
                                                src="/images/alert/alert-tidak-ada-perjanjian-kerjasama.svg"
                                                alt="Tidak Ada PKS"
                                                style={{
                                                    width: 168,
                                                    marginBottom: 16,
                                                }}
                                            />
                                            <div
                                                style={{
                                                    fontSize: 16,
                                                    fontWeight: "bold",
                                                    textAlign: "center",
                                                    marginBottom: "2em",
                                                }}
                                            >
                                                Proposal ini Tidak Menggunakan
                                                Dokumen Perjanjian Kerjasama
                                            </div>
                                        </div>
                                    </>
                                )}

                            {/* End PKS Section */}

                            {isDetailOpen[0] &&
                                isDetailOpen[0].className === "fpkk" && (
                                    <>
                                        <VerticalTableTJSL
                                            labels={[
                                                {
                                                    label: "Tahun Penyaluran",
                                                    key: "tahun",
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
                                                    label: "Nama Lembaga Penerima Bantuan",
                                                    key: "nama_lembaga",
                                                },
                                                {
                                                    label: "Nilai Pencairan",
                                                    key: "nilai_pencairan",
                                                },
                                                {
                                                    label: "Termin Pencairan",
                                                    key: "termin",
                                                },
                                                {
                                                    label: "Nomor FPKK",
                                                    key: "nomor_fpkk",
                                                },
                                                {
                                                    label: "Tanggal FPKK",
                                                    key: "tanggal_fpkk",
                                                },
                                                {
                                                    label: "Nama Kegiatan",
                                                    key: "nama_kegiatan",
                                                },
                                                {
                                                    label: "PIC PT.SMI",
                                                    key: "pic_pt_smi",
                                                },
                                                {
                                                    label: "File FPKK",
                                                    key: "file_fpkk",
                                                },
                                            ]}
                                            data={isDetailOpen[0]?.data || {}}
                                            toCurrencyColumn={[
                                                "nilai_pencairan",
                                            ]}
                                        />

                                        <TableDetailFPKK
                                            numberOfRows={
                                                isDetailOpen[0]?.data?.termin ||
                                                0
                                            }
                                            initialData={
                                                isDetailOpen[0]?.data
                                                    ?.termin_detail || []
                                            }
                                            readOnly
                                        />
                                    </>
                                )}

                            {isDetailOpen[0] &&
                                isDetailOpen[0].className === "spm-pum" && (
                                    <>
                                        <VerticalTableTJSL
                                            labels={[
                                                {
                                                    label: "Tahun Penyaluran",
                                                    key: "tahun",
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
                                                    label: "Program Kegiatan",
                                                    key: "program_kegiatan",
                                                },
                                                {
                                                    label: "Sektor TJSL",
                                                    key: "sektor_tjsl",
                                                },
                                                {
                                                    label: "Nama PIC PT SMI",
                                                    key: "pic_pt_smi",
                                                },
                                            ]}
                                            data={isDetailOpen[0]?.data || {}}
                                            toCurrencyColumn={[
                                                "nilai_pencairan",
                                            ]}
                                        />

                                        <TableDetailSPMPUM
                                            numberOfRows={
                                                isDetailOpen[0]?.data?.termin ||
                                                0
                                            }
                                            initialData={
                                                isDetailOpen[0]?.data
                                                    ?.termin_detail || []
                                            }
                                            readOnly
                                        />
                                    </>
                                )}

                            {isDetailOpen[0] &&
                                isDetailOpen[0].className === "bast" && (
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
                                            {
                                                label: "PIC PT.SMI",
                                                key: "pic_pt_smi",
                                            },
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
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.tahun || "-",
                                            no_proposal:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.no_proposal || "-",
                                            nama_file_assessment:
                                                isDetailOpen[0]?.data
                                                    ?.nama_file_assessment ||
                                                "-",
                                            nilai_pencairan:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.assessment
                                                    ?.jumlah_bantuan_disetujui ||
                                                0,
                                            nama_lembaga_penerima_bantuan:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.lembaga_penerima_bantuan
                                                    ?.nama || "-",
                                            sektor_tjsl:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.assessment?.tema?.tema ||
                                                "-",
                                            pic_pt_smi:
                                                isDetailOpen[0]?.data?.users
                                                    ?.name || "-",
                                            program_kegiatan:
                                                isDetailOpen[0]?.data?.proposal
                                                    ?.program_kegiatan || "-",
                                            tanggal_bast: isDetailOpen[0]?.data
                                                ?.tanggal_bast
                                                ? new Date(
                                                    isDetailOpen[0]?.data?.tanggal_bast,
                                                ).toLocaleDateString(
                                                    "id-ID",
                                                    {
                                                        day: "2-digit",
                                                        month: "2-digit",
                                                        year: "numeric",
                                                    },
                                                )
                                                : "-",
                                            dokument:
                                                formatDokument(
                                                    isDetailOpen[0]?.data
                                                        ?.dokument,
                                                ) || "-",
                                        }}
                                        toCurrencyColumn={["nilai_pencairan"]}
                                    />
                                )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CardDetailTableProgress;
