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
    return (
        <MainPUMK title="Assessment" secondTitle="Detail Assessment">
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
                                Draft Proposal
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Proposal Selesai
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
                            <div className="col-12 mb-4">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detail Assessment</b>
                                </label>
                            </div>

                            <div className="col-12">
                                <div className="form-group row">
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            <strong>
                                                Nama File Assessment
                                            </strong>
                                        </label>
                                    </div>
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            {details.nama_file_assessment}
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            <strong>Tanggal Assessment</strong>
                                        </label>
                                    </div>
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            {details.tanggal_assessment}
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            <strong>Tahun Penyaluran</strong>
                                        </label>
                                    </div>
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            {details.tahun_penyaluran}
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            <strong>Nama Lembaga PUMK</strong>
                                        </label>
                                    </div>
                                    <div className="col-6">
                                        <label>{details.nama_lembaga}</label>
                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            <strong>
                                                Alamat Lembaga Penyalur
                                            </strong>
                                        </label>
                                    </div>
                                    <div className="col-6">
                                        <label>{details.alamat_lembaga}</label>
                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            <strong>Sektor Bantuan</strong>
                                        </label>
                                    </div>
                                    <div className="col-6">
                                        <label>{details.sektor_bantuan}</label>
                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            <strong>
                                                Jumlah Anggaran PUMK
                                            </strong>
                                        </label>
                                    </div>

                                    <div className="col-6">
                                        <label>{details.jumlah_anggaran}</label>
                                    </div>
                                </div>

                                <div className="form-group row">
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            <strong>Jumlah Mitra Binaan</strong>
                                        </label>
                                    </div>

                                    <div className="col-6">
                                        <label>
                                            {details.jumlah_mitra_binaan}
                                        </label>
                                    </div>
                                </div>

                                <div className="form-group row">
                                    <div className="col-6 detail-label-title">
                                        <label>
                                            <strong>File Assessment</strong>
                                        </label>
                                    </div>

                                    <div className="col-6">
                                        <label>{details.upload_file}</label>
                                    </div>
                                </div>
                            </div>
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
