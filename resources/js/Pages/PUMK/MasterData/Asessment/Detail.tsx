import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import PdfPreview from "@/Components/PUMK/Components/IFrame/PdfPreview";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        jumlah_anggaran: number;
        nama_file_assessment: string;
        tanggal_assessment: string;
        tahun_penyaluran: string;
        nama_lembaga: string;
        alamat_lembaga: string;
        sektor_bantuan: string;
        jumlah_mitra_binaan: string;
        upload_file: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    const firstFileName = details.upload_file.split(",")[0].trim();
    const pdfSource = `storage/uploads/assessment_pumk/${firstFileName}`;

    return (
        <MainPUMK
            header="Assessment"
            title="Daftar Assessment"
            secondTitle="Lihat Detil Assessment"
            titleLinks={[`${RoutePUMK.Asessment}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Assessment : </label>
                        {details.status == "draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Selesai
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        <DownloadButton
                            url={`${EndPointRoutePumk.DownloadAssessment}/${details.id}`}
                        />
                        {PermissionCheck([
                            PermissionPUMK.pumkAssessmentEdit.toString(),
                        ]) && (
                            <EditButton
                                label={" Assessment"}
                                addClass="ml-2"
                                url={`${RoutePUMK.EditAssessment}/${details.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkAssessmentEdit.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.AssessmentDelete}/${details.id}`}
                                redirectUrl={`${RoutePUMK.Asessment}`}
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
                                    <b>Detil Assessment</b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Nama File Assessment",
                                        key: "nama_file_assessment",
                                    },
                                    {
                                        label: "Tanggal Assessment",
                                        key: "tanggal_assessment",
                                    },
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun_penyaluran",
                                    },
                                    {
                                        label: "Nama Lembaga Penyalur",
                                        key: "nama_lembaga",
                                    },
                                    {
                                        label: "Alamat Lembaga Penyalur",
                                        key: "alamat_lembaga",
                                    },
                                    {
                                        label: "Sektor Bantuan",
                                        key: "sektor_bantuan",
                                    },
                                    {
                                        label: "Jumlah Anggaran PUMK",
                                        key: "jumlah_anggaran",
                                    },
                                    {
                                        label: "File Assessment",
                                        key: "upload_file",
                                    },
                                ]}
                                data={{
                                    nama_file_assessment:
                                        details.nama_file_assessment,
                                    tanggal_assessment:
                                        details.tanggal_assessment,
                                    tahun_penyaluran: details.tahun_penyaluran,
                                    nama_lembaga: details.nama_lembaga,
                                    alamat_lembaga: details.alamat_lembaga,
                                    sektor_bantuan: details.sektor_bantuan,
                                    jumlah_anggaran: details.jumlah_anggaran,
                                    upload_file: details.upload_file,
                                }}
                                toCurrencyColumn={[
                                    "jumlah_anggaran_pumk",
                                    "total_bayar_ke_SMI",
                                ]}
                            />
                            {details.upload_file && (
                                <PdfPreview
                                    addClass="mt-5"
                                    sourceFile={pdfSource}
                                />
                            )}
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Assessment"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.AssessmentGetHistory}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
