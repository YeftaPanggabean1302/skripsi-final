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
        surat_pernyataan_id: number;
        pks: number | string;
        nomor_pks?: string;
        nama_pks?: string;
        nomer_pihak_kedua?: string;
        tanggal?: string;
        file_legal_review?: string[];
        file_pks?: string[];
        surat_pernyataan: {
            id: number;
            proposal_id: number;
            tanggal_surat: string;
            pks?: number;
            dokument?: string[];
            tahun?: string;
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
                    jumlah_bantuan_disetujui: number;
                    dokument: string[];
                    nama_file: string;
                    tema?: {
                        id: number;
                        tema: string;
                    };
                };
            };
            status: {
                status: string;
            };
            users?: {
                id: number;
                name: string;
            };
        };
        status: {
            status: string;
        };
    };
    picOptions: any;
}

const Detail = () => {
    const { details: initialDetails, picOptions } = usePage()
        .props as any as DetailProps;
    const [details, setDetails] = useState(initialDetails);

    const dokument = details.file_pks || [];
    const firstFileName = dokument[0];

    const dokAssessment =
        details.surat_pernyataan?.proposal?.assessment?.nama_file || "";
    const firstFileNameAssesment = dokAssessment;

    const dokFileLegasReview = details.file_legal_review || [];
    const parsedFileLegalReview =
        typeof dokFileLegasReview === "string"
            ? JSON.parse(dokFileLegasReview)
            : dokFileLegasReview;
    const fileNameLegalReview =
        Array.isArray(parsedFileLegalReview) && parsedFileLegalReview.length > 0
            ? parsedFileLegalReview.join(",")
            : "-";

    const dokFilePKS = details.file_pks || [];
    const parsedFilePKS =
        typeof dokFilePKS === "string" ? JSON.parse(dokFilePKS) : dokFilePKS;
    const FileNamePKS =
        Array.isArray(parsedFilePKS) && parsedFilePKS.length > 0
            ? parsedFilePKS.join(",")
            : "-";

    const refreshDetails = async () => {
        try {
            const res = await axios.post(
                `${EndPointRouteTJSL.PksRefreshDetail}/${details.id}`,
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
            header="Perjanjian Kerja Sama"
            title="Daftar Perjanjian Kerja Sama"
            secondTitle="Lihat Detil Perjanjian Kerja Sama"
            titleLinks={[`${RouteTJSL.Pks}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Perjanjian Kerja Sama : </label>
                        {details.status?.status === "Draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-tjsl ml-2 btn-sm"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        ) : details.status?.status === "Baru" ? (
                            <button
                                type="button"
                                className="badge badge-info-tjsl ml-2 btn-sm"
                                style={{ pointerEvents: "none" }}
                            >
                                Baru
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
                        {PermissionCheck([PermissionTJSL.tjslPksChangePic]) ? (
                            <>
                                {dokument.length > 0 && firstFileName && (
                                    <DownloadButton
                                        addClass="btn-sm"
                                        url={`${EndPointRouteTJSL.PksDownload}/${details.id}`}
                                    />
                                )}
                                <EditPicButton
                                    url={`${EndPointRouteTJSL.PksEditPic}/${details.surat_pernyataan.id}`}
                                    picOptions={picOptions}
                                    onSuccess={refreshDetails}
                                    currentPic={
                                        details.surat_pernyataan.users?.name
                                    }
                                    addClass="ml-1 btn-sm"
                                />
                            </>
                        ) : (
                            <>
                                {dokument.length > 0 && firstFileName && (
                                    <DownloadButton
                                        addClass="ml-1 btn-sm"
                                        url={`${EndPointRouteTJSL.PksDownload}/${details.id}`}
                                    />
                                )}
                                {PermissionCheck([
                                    PermissionTJSL.tjslPksEdit.toString(),
                                ]) && (
                                    <EditButton
                                        label={" Perjanjian Kerja Sama"}
                                        addClass="ml-2"
                                        url={`${RouteTJSL.EditPks}/${details.id}`}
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
                                        Detil Perjanjian Kerja Sama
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
                                    { label: "PIC PT.SMI", key: "pic_pt_smi" },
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
                                        details.surat_pernyataan?.tahun || "-",
                                    no_proposal:
                                        details.surat_pernyataan?.proposal
                                            ?.no_proposal || "-",
                                    nama_lembaga_penerima_bantuan:
                                        details.surat_pernyataan?.proposal
                                            ?.lembaga_penerima_bantuan?.nama ||
                                        "-",
                                    nama_file_assessment:
                                        firstFileNameAssesment || "-",
                                    sektor_tjsl:
                                        details.surat_pernyataan?.proposal
                                            ?.assessment?.tema?.tema || "-",
                                    program_kegiatan:
                                        details.surat_pernyataan?.proposal
                                            ?.program_kegiatan || "-",
                                    nominal_bantuan:
                                        details.surat_pernyataan?.proposal
                                            ?.assessment
                                            ?.jumlah_bantuan_disetujui || 0,
                                    nomor_pks: details.nomor_pks || "-",
                                    tanggal_pks: details.tanggal
                                        ? new Date(
                                              details.tanggal,
                                          ).toLocaleDateString("id-ID", {
                                              day: "2-digit",
                                              month: "2-digit",
                                              year: "numeric",
                                          })
                                        : "-",
                                    pic_pt_smi:
                                        details.surat_pernyataan.users?.name ||
                                        "-",
                                    file_legal_review:
                                        parsedFileLegalReview.length > 0 ? (
                                            <ul
                                                style={{
                                                    margin: 0,
                                                    paddingLeft: 20,
                                                }}
                                            >
                                                {parsedFileLegalReview.map(
                                                    (
                                                        item: string,
                                                        idx: number,
                                                    ) => (
                                                        <li key={idx}>
                                                            {item}
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        ) : (
                                            ""
                                        ),
                                    file_pks:
                                        parsedFilePKS.length > 0 ? (
                                            <ul
                                                style={{
                                                    margin: 0,
                                                    paddingLeft: 20,
                                                }}
                                            >
                                                {parsedFilePKS.map(
                                                    (
                                                        item: string,
                                                        idx: number,
                                                    ) => (
                                                        <li key={idx}>
                                                            {item}
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        ) : (
                                            ""
                                        ),
                                }}
                                toCurrencyColumn={["nominal_bantuan"]}
                            />
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Perjanjian Kerja Sama"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.PksHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
