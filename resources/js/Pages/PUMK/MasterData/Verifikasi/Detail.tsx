import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { Label } from "@amcharts/amcharts5";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        nama_file_assessment: string;
        nama_file_verifikasi: string;
        tahun_penyaluran: string;
        nama_lembaga: string;
        nomor_perjanjian: string;
        tanggal_verifikasi: string;
        upload_file: string;
        upload_file_pendukung: string;
        nomor_pks: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK
            header="Verifikasi"
            title="Daftar Verifikasi"
            secondTitle="Lihat Detil Verifikasi"
            titleLinks={[`${RoutePUMK.Verifikasi}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Verifikasi : </label>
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
                            url={`${EndPointRoutePumk.DownloadVerifikasi}/${details.id}`}
                        />

                        {PermissionCheck([
                            PermissionPUMK.pumkVerifikasiEdit.toString(),
                        ]) && (
                            <EditButton
                                label={"Verifikasi"}
                                addClass="ml-2"
                                url={`${RoutePUMK.EditVerifikasi}/${details.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkVerifikasiDelete.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.VerifikasiDelete}/${details.id}`}
                                redirectUrl={`${RoutePUMK.Verifikasi}`}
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
                                    <b>Detil Verifikasi</b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Nama File Assessment",
                                        key: "nama_file_assessment",
                                    },
                                    {
                                        label: "Nama File Verifikasi",
                                        key: "nama_file_verifikasi",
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
                                        label: "Nomor Perjanjian",
                                        key: "nomor_perjanjian",
                                    },
                                    {
                                        label: "Tanggal Verifikasi",
                                        key: "tanggal_verifikasi",
                                    },
                                    {
                                        label: "File Lembar Verifikasi",
                                        key: "upload_file",
                                    },
                                    {
                                        label: "File Dokumen Pendukung Verifikasi",
                                        key: "upload_file_pendukung",
                                    },
                                ]}
                                data={{
                                    nama_file_assessment:
                                        details.nama_file_assessment,
                                    nama_file_verifikasi:
                                        details.nama_file_verifikasi,
                                    tahun_penyaluran: details.tahun_penyaluran,
                                    nama_lembaga: details.nama_lembaga,
                                    nomor_perjanjian: details.nomor_pks,
                                    tanggal_verifikasi:
                                        details.tanggal_verifikasi,
                                    upload_file: details.upload_file,
                                    upload_file_pendukung:
                                        details.upload_file_pendukung,
                                }}
                                dateFormatColumn={["tanggal_verifikasi"]}
                            />
                        </CardNoHeader>
                    </div>
                </div>
                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Verifikasi"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.VerifikasiGetHistory}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
