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
        nama_file_memo: string;
        tahun_penyaluran: string;
        nomor_memo: string;
        perihal: string;
        tanggal_memo: string;
        upload_file: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK
            title="Memo Penyalur"
            secondTitle="Lihat Detail Memo Penyalur"
        >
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
                        url={`${EndPointRoutePumk.DownloadMemoProposal}/${details.id}`}
                    />
                    {PermissionCheck([
                        PermissionPUMK.pumkMemoPenyalurEdit.toString(),
                    ]) && (
                        <EditButton
                            label={"Memo Penyalur"}
                            addClass="ml-2"
                            url={`${EndPointRoutePumk.MemoProposalEdit}/${details.id}`}
                        />
                    )}

                    {PermissionCheck([
                        PermissionPUMK.pumkMemoPenyalurDelete.toString(),
                    ]) && (
                        <DeleteButton
                            addClass="ml-2"
                            apiUrl={`${EndPointRoutePumk.MemoProposalDelete}/${details.id}`}
                            redirectUrl={`${RoutePUMK.MemoPenyaluran}`}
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
                                    <label>{details.nama_file_memo}</label>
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
                                        <strong>Nomor Memo</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nomor_memo}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Perihal</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.perihal}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Tanggal Memo</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.tanggal_memo}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>File Memo</strong>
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
                    header={"Memo Penyalur"}
                    message={"log history"}
                    apiEndpoint={`${EndPointRoutePumk.MemoProposalGetHistory}/${details.id}`}
                />
            </div>
        </MainPUMK>
    );
};

export default Detail;
