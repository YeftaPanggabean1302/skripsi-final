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
        estimasi_biaya: number;
        nama_file_assessment: string;
        nama_file_fpkk: string;
        tanggal_assessment: string;
        tahun_penyaluran: string;
        nomor_fpkk: string;
        nama_kegiatan: string;
        tanggal_fpkk: string;
        waktu_pelaksanaan: string;
        nama_lembaga_penyalur: string;
        upload_file: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    const firstFileName = details.upload_file.split(",")[0].trim();
    const pdfSource = `storage/uploads/fpkk_pumk/${firstFileName}`;

    console.log(details.upload_file, details.upload_file == "-");

    return (
        <MainPUMK
            header="FPKK"
            title="Daftar FPKK"
            secondTitle="Lihat Detil FPKK"
            titleLinks={[`${RoutePUMK.FPKK}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status FPKK : </label>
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
                            url={`${EndPointRoutePumk.DownloadFPKK}/${details.id}`}
                        />

                        {PermissionCheck([
                            PermissionPUMK.pumkFpkkEdit.toString(),
                        ]) && (
                            <EditButton
                                label={"FPKK"}
                                addClass="ml-2"
                                url={`${RoutePUMK.EditFPKK}/${details.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkFpkkDelete.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.FPKKDelete}/${details.id}`}
                                redirectUrl={`${RoutePUMK.FPKK}`}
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
                                    <b>Detil FPKK</b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Nama File Assessment",
                                        key: "nama_file_assessment",
                                    },
                                    {
                                        label: "Nama File FPKK",
                                        key: "nama_file_fpkk",
                                    },
                                    {
                                        label: "Nama Lembaga Penyalur",
                                        key: "nama_lembaga_penyalur",
                                    },
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun_penyaluran",
                                    },
                                    {
                                        label: "Nomor FPKK",
                                        key: "nomor_fpkk",
                                    },
                                    {
                                        label: "Nama Kegiatan",
                                        key: "nama_kegiatan",
                                    },
                                    {
                                        label: "Tanggal FPKK",
                                        key: "tanggal_fpkk",
                                    },
                                    {
                                        label: "Estimasi Biaya",
                                        key: "estimasi_biaya",
                                    },
                                    {
                                        label: "File FPKK",
                                        key: "upload_file",
                                    },
                                ]}
                                data={{
                                    nama_file_assessment:
                                        details.nama_file_assessment,
                                    nama_file_fpkk: details.nama_file_fpkk,
                                    nama_lembaga_penyalur:
                                        details.nama_lembaga_penyalur,
                                    tahun_penyaluran: details.tahun_penyaluran,
                                    nomor_fpkk: details.nomor_fpkk,
                                    nama_kegiatan: details.nama_kegiatan,
                                    tanggal_fpkk: details.tanggal_fpkk,
                                    estimasi_biaya: details.estimasi_biaya,
                                    upload_file: details.upload_file,
                                }}
                                toCurrencyColumn={["estimasi_biaya"]}
                                dateFormatColumn={[
                                    "tanggal_fpkk",
                                    "tanggal_assessment",
                                ]}
                            />
                            {details.upload_file !== "-" &&
                                details.upload_file.trim() !== "" && (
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
                        header={"FPKK"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.FPKKGetHistory}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
