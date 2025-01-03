import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { TableColumnMitraBinaanDetail } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { toCurrency } from "@/Utils/utils";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        tahun_penyaluran: string;
        nama_lembaga_penyalur: string;
        wilayah_penyaluran: string;
        jumlah_anggaran_pumk: string;
        id_lembaga_penyaluran_details: string;
        deleteable: boolean;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK title="Master Mitra Binaan" secondTitle="Detail Mitra Binaan">
            <div className="col-10">
                <div className="col-6">
                    <label>Status Mitra Binaan : </label>
                    {details.status == "draft" ? (
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            Draft Mitra Binaan
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="btn btn-success btn-sm ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            Mitra Binaan Selesai
                        </button>
                    )}
                </div>
                <div className="col-6 d-flex justify-content-end">
                    {PermissionCheck([
                        PermissionPUMK.pumkMitraBinaanCreate.toString(),
                    ]) && (
                        <EditButton
                            label={"Mitra Binaan"}
                            addClass="ml-2"
                            url={`${RoutePUMK.EditMitraBinaan}/${details.id}`}
                        />
                    )}

                    {PermissionCheck([
                        PermissionPUMK.pumkMitraBinaanDelete.toString(),
                    ]) && (
                        <DeleteButton
                            addClass="ml-2"
                            apiUrl={`${EndPointRoutePumk.MitraBinaanDelete}/${details.id}`}
                            redirectUrl={`${RoutePUMK.MitraBinaan}`}
                        />
                    )}
                </div>
                <div className="col-12 mt-3">
                    <CardNoHeader addClass="mt-3">
                        <div className="col-6">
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
                                    <label>
                                        {details.nama_lembaga_penyalur}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Wilayah Penyaluran</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.wilayah_penyaluran}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Jumlah Anggaran PUMK</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {toCurrency(
                                            details.jumlah_anggaran_pumk,
                                        )}
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className="col-12">
                            <TablePUMK
                                linkAdd={``}
                                linkDetail={``}
                                columns={TableColumnMitraBinaanDetail}
                                apiEndpoint={`${EndPointRoutePumk.MitraBinaanListDetail}/${details.id}`}
                                showYearFilter={false}
                                showStatusFilter={false}
                                showButtonAdd={false}
                                showSearch={false}
                                toCurrencyColumn={["jumlah_pembiayaan"]}
                            />
                        </div>
                    </CardNoHeader>
                </div>
            </div>
            <div className="col-2 px-0">
                <WorkLogHistory
                    header={"Mitra Binaan"}
                    message={"log history"}
                    apiEndpoint={`${EndPointRoutePumk.MitraBinaanGetHistory}/${details.id}`}
                />
            </div>
        </MainPUMK>
    );
};

export default Detail;
