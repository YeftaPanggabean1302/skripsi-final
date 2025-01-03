import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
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
        <MainPUMK title="Verifikasi" secondTitle="Detail Verifikasi">
            <div className="col-10">
                <div className="col-6">
                    <label>Status Verifikasi : </label>
                    {details.status == "draft" ? (
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            Draft Verifikasi
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="btn btn-success btn-sm ml-2"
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
                        <div className="col-6">
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama File Assessment</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {details.nama_file_assessment}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama File</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {details.nama_file_verifikasi}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Tahun Penyaluran</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.tahun_penyaluran}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama Lembaga Penyalur</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nama_lembaga}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nomor Perjanjian</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nomor_pks}</label>
                                </div>
                            </div>
                            {/* </div>
                        <div className="col-6"> */}
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Tanggal Verifikasi</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.tanggal_verifikasi}</label>
                                </div>
                            </div>

                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>File Verifikasi</strong>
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
                    header={"Verifikasi"}
                    message={"log history"}
                    apiEndpoint={`${EndPointRoutePumk.VerifikasiGetHistory}/${details.id}`}
                />
            </div>
        </MainPUMK>
    );
};

export default Detail;
