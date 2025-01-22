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
        nama_file_bast: string;
        tahun_penyaluran: string;
        pihak_pertama: string;
        pihak_kedua: string;
        jumlah_anggaran: number;
        upload_file: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK title="BAST" secondTitle="Detail BAST">
            <div className="col-10">
                <div className="col-6">
                    <label>Status BAST : </label>
                    {details.status == "draft" ? (
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            Draft BAST
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="btn btn-success btn-sm ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            BAST Selesai
                        </button>
                    )}
                </div>
                <div className="col-6 d-flex justify-content-end">
                    <DownloadButton
                        url={`${EndPointRoutePumk.DownloadBAST}/${details.id}`}
                    />
                    <EditButton
                        label={"BAST"}
                        addClass="ml-2"
                        url={`${RoutePUMK.EditBAST}/${details.id}`}
                    />
                    <DeleteButton
                        addClass="ml-2"
                        apiUrl={`${EndPointRoutePumk.BASTDelete}/${details.id}`}
                        redirectUrl={`${RoutePUMK.BAST}`}
                    />
                </div>
                <div className="col-12 mt-3">
                    <CardNoHeader addClass="mt-3">
                        <div className="col-6">
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama File</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nama_file_bast}</label>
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
                                        <strong>Pihak Pertama</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.pihak_pertama}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Pihak Kedua</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.pihak_kedua}</label>
                                </div>
                            </div>
                            {/* </div>
                        <div className="col-6"> */}
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Jumlah Anggaran PUMK</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        Rp.{" "}
                                        {new Intl.NumberFormat("id-ID").format(
                                            details.jumlah_anggaran,
                                        )}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>File BAST</strong>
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
                    header={"BAST"}
                    message={"log history"}
                    apiEndpoint={`${EndPointRoutePumk.BASTGetHistory}/${details.id}`}
                />
            </div>
        </MainPUMK>
    );
};

export default Detail;
