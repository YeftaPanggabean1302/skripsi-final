import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { usePage } from "@inertiajs/inertia-react";
import React from "react";

interface AssessmentDetails {
    id: number;
    nama_file_assessment: string;
    tahun_penyaluran: string;
}

interface DetailProps {
    assessment: AssessmentDetails;
    status: string;
    id: number;
    nama_file_pks: string;
    nomor_pks: string;
    nama_pks: string;
    tanggal_pks: string;
    nama_pihak_kedua: string;
    nomor_pks_pihak_kedua: string;
    nama_lembaga_penyalur: string;
    upload_file_legal_review: string;
    upload_file_pks: string;
}

const Detail = () => {
    const { props } = usePage();

    const details = props.details as DetailProps;

    return (
        <MainPUMK title="Perjanjian Kerjasama" secondTitle="Lihat Detail PKS">
            <div className="col-10">
                <div className="col-6">
                    <label>Status Proposal : </label>
                    {details.status == "draft" ? (
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            Draft Proposal
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="btn btn-success btn-sm ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            Proposal Selesai
                        </button>
                    )}
                </div>
                <div className="col-6 d-flex justify-content-end">
                    <DownloadButton
                        url={`${EndPointRoutePumk.DownloadPks}/${details.id}`}
                    />
                    {PermissionCheck([
                        PermissionPUMK.pumkPerjanjianKerjasamaEdit.toString(),
                    ]) && (
                        <EditButton
                            label={"PKS"}
                            addClass="ml-2"
                            url={`${EndPointRoutePumk.PksEdit}/${details.id}`}
                        />
                    )}

                    {PermissionCheck([
                        PermissionPUMK.pumkPerjanjianKerjasamaDelete.toString(),
                    ]) && (
                        <DeleteButton
                            addClass="ml-2"
                            apiUrl={`${EndPointRoutePumk.PksDelete}/${details.id}`}
                            redirectUrl={`${RoutePUMK.Pks}`}
                        />
                    )}
                </div>
                <div className="col-12 mt-3">
                    <CardNoHeader>
                        <div className="col-6">
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama File Assessment</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {
                                            details.assessment
                                                .nama_file_assessment
                                        }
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
                                    <label>{details.nama_file_pks}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Tahun Penyaluran</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {details.assessment.tahun_penyaluran}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nomor PKS</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nomor_pks}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama PKS</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nama_pks}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Tanggal PKS</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.tanggal_pks}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama Pihak Kedua</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {details.nama_lembaga_penyalur}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nomor Pihak Kedua</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {details.nomor_pks_pihak_kedua}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>File Legal Review</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {details.upload_file_legal_review}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>File PKS</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.upload_file_pks}</label>
                                </div>
                            </div>
                        </div>
                    </CardNoHeader>
                </div>
            </div>
            <div className="col-2 px-0">
                <WorkLogHistory
                    header={"PKS"}
                    message={"log history"}
                    apiEndpoint={`${EndPointRoutePumk.PksGetHistory}/${details.id}`}
                />
            </div>
        </MainPUMK>
    );
};

export default Detail;
