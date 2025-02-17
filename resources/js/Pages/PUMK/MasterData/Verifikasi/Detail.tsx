import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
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
        nama_file_verifikasi: string;
        tahun_penyaluran: string;
        nama_lembaga: string;
        nomor_perjanjian: string;
        tanggal_verifikasi: string;
        upload_file: string;
        nomor_pks: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK
            header="Verifikasi"
            title="Daftar Verifikasi"
            secondTitle="Lihat Detail Verifikasi"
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
                                Draft Verifikasi
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Verifikasi Selesai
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
                            <div className="col-12 mb-4">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detail Verifikasi</b>
                                </label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nama File Assessment</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nama_file_assessment}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nama File</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nama_file_verifikasi}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Tahun Penyaluran</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.tahun_penyaluran}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nama Lembaga Penyalur</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nama_lembaga}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nomor Perjanjian</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nomor_pks}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Tanggal Verifikasi</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.tanggal_verifikasi}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>File Verifikasi</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.upload_file}</label>
                            </div>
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
