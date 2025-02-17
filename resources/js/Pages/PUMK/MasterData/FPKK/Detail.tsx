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
    return (
        <MainPUMK
            header="FPKK"
            title="Daftar FPKK"
            secondTitle="Lihat Detail FPKK"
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
                                Draft FPKK
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                FPKK Selesai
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
                            <div className="col-12 mb-4">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detail FPKK</b>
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
                                <label>{details.nama_file_fpkk}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nama Lembaga Penyalur</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nama_lembaga_penyalur}</label>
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
                                    <strong>Nomor FPKK</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nomor_fpkk}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nama Kegiatan</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nama_kegiatan}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Tanggal FPKK</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.tanggal_fpkk}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Estimasi Biaya</strong>
                                </label>
                            </div>

                            <div className="col-8 detail-label-information">
                                <label>
                                    Rp.{" "}
                                    {new Intl.NumberFormat("id-ID").format(
                                        details.estimasi_biaya,
                                    )}
                                </label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>File FPKK</strong>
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
