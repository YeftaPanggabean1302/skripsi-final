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
import { dateFormat } from "@/Utils/utils";
import { useState } from "react";
import axios from "axios";
import React from "react";
import EditPicButton from "@/Components/TJSL/Components/Buttons/FSA/EditPicButton";
import { usePage } from "@inertiajs/inertia-react";

interface DetailProps {
    details: {
        id: number;
        status: {
            status: string;
        };
        fsa: {
            tanggal_fsa: string;
            jumlah_bantuan_diajukan: string | number;
            tahapan: string;
            proposal: {
                tahun: string;
                no_proposal: string;
                dokument: string;
                program_kegiatan: string;
                lembaga_penerima_bantuan: {
                    nama: string;
                };
                users: {
                    name: string;
                };
                tema: {
                    tema: string;
                };
            };
        };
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
    const [showEditPic, setShowEditPic] = useState(false);
    const [namaPic, setNamaPic] = useState(details.fsa.proposal.users.name);
    const [loadingPic, setLoadingPic] = useState(false);
    const [errorPic, setErrorPic] = useState<string | null>(null);
    const [successPic, setSuccessPic] = useState<string | null>(null);

    if (details.fsa.proposal.dokument) {
        try {
            const parsed = JSON.parse(details.fsa.proposal.dokument);
            dokument = Array.isArray(parsed) ? parsed : [parsed];
        } catch {
            dokument = [details.fsa.proposal.dokument];
        }
    }
    const textDokument = dokument.join(",");
    const firstFileName = dokument[0];
    const pdfSource = `storage/tjsl/uploads/survei/${firstFileName}`;

    const refreshDetails = async () => {
        try {
            const res = await axios.post(
                `${EndPointRouteTJSL.SurveiRefreshDetail}/${details.id}`,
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
            header="Survei"
            title="Daftar Survei"
            secondTitle="Lihat Detil Survei"
            titleLinks={[`${RouteTJSL.Survei}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Survei : </label>
                        {details.status?.status === "Baru" ? (
                            <button
                                type="button"
                                className="badge badge-warning-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Baru
                            </button>
                        ) : details.status?.status === "Draft" ? (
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
                            url={`${EndPointRouteTJSL.SurveiEditPic}/${details.id}`}
                            picOptions={picOptions}
                            onSuccess={refreshDetails}
                            currentPic={details.fsa.proposal.users.name}
                        />
                        <DownloadButton
                            addClass="ml-2"
                            url={`${EndPointRouteTJSL.SurveiDownload}/${details.id}`}
                        />
                        <EditButton
                            label={" Butuh Survei"}
                            addClass="ml-2"
                            url={`${RouteTJSL.EditSurvei}/${details.id}`}
                        />

                        <DeleteButton
                            addClass="ml-2"
                            apiUrl={`${RouteTJSL.DeleteSurvei}/${details.id}`}
                            redirectUrl={RouteTJSL.Survei}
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
                                        Detil Form Survei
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
                                        label: "Tanggal FSA",
                                        key: "tanggal_fsa",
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
                                        label: "Tahapan",
                                        key: "tahapan",
                                    },
                                    {
                                        label: "Dokumen Proposal",
                                        key: "dokument",
                                    },
                                ]}
                                data={{
                                    tahun: details.fsa.proposal.tahun,
                                    no_proposal:
                                        details.fsa.proposal.no_proposal,
                                    nama_lembaga:
                                        details.fsa.proposal
                                            .lembaga_penerima_bantuan.nama,
                                    tanggal_fsa: formatTanggalFSA(
                                        details.fsa.tanggal_fsa,
                                    ),
                                    tema: details.fsa.proposal?.tema?.tema,
                                    program_kegiatan:
                                        details.fsa.proposal.program_kegiatan,
                                    jumlah_bantuan_diajukan:
                                        details.fsa.jumlah_bantuan_diajukan,
                                    tahapan: details.fsa.tahapan,
                                    dokument:
                                        dokument.length > 0 ? textDokument : "",
                                }}
                            />
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Survei"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.SurveiHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
