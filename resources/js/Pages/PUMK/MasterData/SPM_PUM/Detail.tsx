import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        nama_file_assessment: string;
        jumlah_anggaran: number;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK title="SPM/PUM Detail" secondTitle="Detail SPM/PUM">
            <div className="col-10">
                <div className="col-6">
                    <label>Status Proposal : </label>
                    {details.status == "draft" ? (
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm ml-2"
                        >
                            Draft Proposal
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="btn btn-success btn-sm ml-2"
                        >
                            Proposal Selesai
                        </button>
                    )}
                </div>
                <div className="col-6 d-flex justify-content-end">
                    <DownloadButton />
                    <EditButton
                        label={"Memo Penyaluran"}
                        addClass="ml-2"
                        url={`${RoutePUMK.EditAssessment}/${details.id}`}
                    />
                    <DeleteButton
                        addClass="ml-2"
                        apiUrl={`${EndPointRoutePumk.AssessmentDelete}/${details.id}`}
                        redirectUrl={`${RoutePUMK.Asessment}`}
                    />
                </div>
                <div className="col-12 mt-3">
                    <CardNoHeader addClass="mt-3">
                        <div className="col-6">
                            <div className="form-group row">
                                <label>
                                    <strong>Nama File Assessment</strong>
                                </label>
                                <label>{details.nama_file_assessment}</label>
                            </div>
                            <div className="form-group row">
                                <label>
                                    <strong>Tanggal Assessment</strong>
                                </label>
                            </div>
                            <div className="form-group row">
                                <label>
                                    <strong>Tahun Penyaluran PUMK</strong>
                                </label>
                            </div>
                            <div className="form-group row">
                                <label>
                                    <strong>Nama Lembaga PUMK</strong>
                                </label>
                            </div>
                            <div className="form-group row">
                                <label>
                                    <strong>Alamat Lembaga Penyalur</strong>
                                </label>
                            </div>
                            <div className="form-group row">
                                <label>
                                    <strong>Sektor Bantuan</strong>
                                </label>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="form-group row">
                                <label>
                                    <strong>Jumlah Anggaran PUMK</strong>
                                </label>
                                <label>Rp. {details.jumlah_anggaran}</label>
                            </div>

                            <div className="form-group row">
                                <label>
                                    <strong>Jumlah Mitra Binaan</strong>
                                </label>
                            </div>

                            <div className="form-group row">
                                <label>
                                    <strong>File Assessment</strong>
                                </label>
                            </div>
                        </div>
                    </CardNoHeader>
                </div>
            </div>
            <div className="col-2">
                <WorkLogHistory />
            </div>
        </MainPUMK>
    );
};

export default Detail;
