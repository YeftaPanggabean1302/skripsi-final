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
        nama_file_assessment: string;
        tahun_penyaluran: string;
        nama_lembaga: string;
        jumlah_anggaran: number;
        upload_file_invoice: string;
        upload_file_kwitansi: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    // Initialize variables only if the file paths are not empty
    const firstFileNameInvoice = details.upload_file_invoice
        ? details.upload_file_invoice.split(",")[0].trim()
        : "";
    const pdfSourceInvoice = firstFileNameInvoice
        ? `storage/uploads/spm_pum_pumk/${firstFileNameInvoice}`
        : "";
    const firstFileNameKwitansi = details.upload_file_kwitansi
        ? details.upload_file_kwitansi.split(",")[0].trim()
        : "";
    const pdfSourceKwitansi = firstFileNameKwitansi
        ? `storage/uploads/spm_pum_pumk/${firstFileNameKwitansi}`
        : "";

    return (
        <MainPUMK
            header="SPM/PUM"
            title="Daftar SPM/PUM"
            secondTitle="Lihat Detil SPM/PUM"
            titleLinks={[`${RoutePUMK.SPM_PUM}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status SPM/PUM : </label>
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
                            url={`${EndPointRoutePumk.DownloadSPM_PUM}/${details.id}`}
                        />

                        {PermissionCheck([
                            PermissionPUMK.pumkSpmPumEdit.toString(),
                        ]) && (
                            <EditButton
                                label={"SPM/PUM"}
                                addClass="ml-2"
                                url={`${RoutePUMK.EditSPM_PUM}/${details.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkSpmPumDelete.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.SPM_PUMDelete}/${details.id}`}
                                redirectUrl={`${RoutePUMK.SPM_PUM}`}
                            />
                        )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader addClass="mt-3">
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detil SPM/PUM</b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Nama File Assessment",
                                        key: "nama_file_assessment",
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
                                        label: "Upload File Invoice",
                                        key: "upload_file_invoice",
                                    },
                                    {
                                        label: "Upload File Kwitansi",
                                        key: "upload_file_kwitansi",
                                    },
                                ]}
                                data={{
                                    nama_file_assessment:
                                        details.nama_file_assessment,
                                    tahun_penyaluran: details.tahun_penyaluran,
                                    nama_lembaga: details.nama_lembaga,
                                    upload_file_invoice:
                                        details.upload_file_invoice,
                                    upload_file_kwitansi:
                                        details.upload_file_kwitansi,
                                }}
                            />
                            {details.upload_file_invoice && (
                                <>
                                    <label className="mt-3 fs-9 fw-bold">
                                        Preview File Invoice:
                                    </label>
                                    <PdfPreview
                                        addClass="mt-0"
                                        sourceFile={pdfSourceInvoice}
                                    />
                                </>
                            )}
                            {details.upload_file_kwitansi && (
                                <>
                                    <label className="mt-5 fs-9 fw-bold">
                                        Preview File Kwitansi:
                                    </label>
                                    <PdfPreview
                                        addClass="mt-0"
                                        sourceFile={pdfSourceKwitansi}
                                    />
                                </>
                            )}
                        </CardNoHeader>
                    </div>
                </div>
                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"SPM_PUM"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.SPM_PUMGetHistory}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
