import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { TableLembagaPenyalurDetail } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { log } from "logrocket";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        nama_lembaga_penyalur: string;
        alamat_lembaga_penyalur: string;
        nama_pic: string;
        nomor_telepone: string;
        nama_akun_rekening: string;
        nama_bank: string;
        npwp: string;
        nib: string;
        deleteable: boolean;
        prihal: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK
            title="Master Lembaga Penyalur"
            secondTitle="Detail Lembaga Penyalur"
        >
            <div className="col-10">
                <div className="col-6"></div>
                <div className="col-6 d-flex justify-content-end">
                    {PermissionCheck([
                        PermissionPUMK.pumkLembagaPenyaluranEdit.toString(),
                    ]) && (
                        <EditButton
                            label={"Lembaga Penyaluran"}
                            addClass="ml-2"
                            url={`${RoutePUMK.EditLembagaPenyalur}/${details.id}`}
                        />
                    )}

                    {PermissionCheck([
                        PermissionPUMK.pumkLembagaPenyaluranDelete.toString(),
                    ]) &&
                        details.deleteable && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.LembagaPenyalurDelete}/${details.id}`}
                                redirectUrl={`${RoutePUMK.ListLembagaPenyalurMasterData}`}
                            />
                        )}
                </div>
                <div className="col-12 mt-3">
                    <CardNoHeader addClass="mt-3">
                        <div className="col-6">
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
                                        <strong>Alamat Lembaga Penyalur</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {details.alamat_lembaga_penyalur}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama PIC</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nama_pic}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nomor Kontak PIC</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nomor_telepone}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama Akun Rekening</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nama_akun_rekening}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Nama Bank</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nama_bank}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Deskripsi</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.prihal}</label>
                                </div>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>NPWP</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.npwp}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>NIB</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.nib}</label>
                                </div>
                            </div>
                        </div>
                        <div className="col-12">
                            <TablePUMK
                                linkAdd={``}
                                linkDetail={``}
                                columns={TableLembagaPenyalurDetail}
                                apiEndpoint={`${EndPointRoutePumk.LembagaPenyalurDetailTable}/${details.id}`}
                                showYearFilter={false}
                                showStatusFilter={false}
                                showButtonAdd={false}
                                showSearch={false}
                                toCurrencyColumn={["jumlah_anggaran"]}
                            />
                        </div>
                    </CardNoHeader>
                </div>
            </div>
            <div className="col-2 px-0">
                <WorkLogHistory
                    header={"Lembaga Penyalur"}
                    message={"log history"}
                    apiEndpoint={`${EndPointRoutePumk.LembagaPenyalurGetHistory}/${details.id}`}
                />
            </div>
        </MainPUMK>
    );
};

export default Detail;
