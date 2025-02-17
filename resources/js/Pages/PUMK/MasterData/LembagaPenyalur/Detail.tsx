import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import Table from "@/Components/PUMK/Components/Table/Main/Table";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { TableLembagaPenyalurDetail } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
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
            header="Lembaga Penyalur"
            title="Daftar Lembaga Penyalur"
            secondTitle="Lihat Detail Lembaga Penyalur"
            titleLinks={[`${RoutePUMK.lembagaPenyalurMasterData}`]}
        >
            <DetailPUMK>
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
                            <div className="col-12 mb-4">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detail Lembaga Penyalur</b>
                                </label>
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
                                    <strong>Alamat Lembaga Penyalur</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.alamat_lembaga_penyalur}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nama PIC</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nama_pic}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nomor Kontak PIC</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nomor_telepone}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nama Akun Rekening</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nama_akun_rekening}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Nama Bank</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nama_bank}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>Deskripsi</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.prihal}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>NPWP</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.npwp}</label>
                            </div>
                            <div className="col-4 detail-label-title">
                                <label>
                                    <strong>NIB</strong>
                                </label>
                            </div>
                            <div className="col-8 detail-label-information">
                                <label>{details.nib}</label>
                            </div>
                            <div className="col-12 px-0 py-3 text-center">
                                <svg
                                    width="1087"
                                    height="1"
                                    viewBox="0 0 1087 1"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <line
                                        y1="0.5"
                                        x2="1087"
                                        y2="0.5"
                                        stroke="#C6C6C9"
                                        stroke-dasharray="10 10"
                                    />
                                </svg>
                            </div>
                            <div className="col-12">
                                <Table
                                    addClassTable={"table-bordered"}
                                    linkDetail={``}
                                    columns={TableLembagaPenyalurDetail}
                                    apiEndpoint={`${EndPointRoutePumk.LembagaPenyalurDetailTable}/${details.id}`}
                                    toCurrencyColumn={["jumlah_anggaran"]}
                                    dateFormatColumn={[""]}
                                    yearFormatColumn={["tahun_penyaluran"]}
                                    showEntries={false}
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
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
