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
        tahun_penyaluran: string;
        nama_lembaga: string;
        jumlah_anggaran: number;
        upload_file_invoice: string;
        upload_file_kwitansi: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK
            header="SPM/PUM"
            title="Daftar SPM/PUM"
            secondTitle="Lihat Detail SPM/PUM"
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
                                Draft SPM/PUM
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                SPM/PUM Selesai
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
                            <div className="col-12 mb-4">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detail SPM/PUM</b>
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
                                    <strong>File Invoice</strong>
                                </label>
                            </div>

                            <div className="col-8 detail-label-information">
                                <label>{details.upload_file_invoice}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>File Kwitansi</strong>
                                </label>
                            </div>

                            <div className="col-8 detail-label-information">
                                <label>{details.upload_file_kwitansi}</label>
                            </div>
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
