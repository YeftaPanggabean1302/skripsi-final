import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import Table from "@/Components/PUMK/Components/Table/Main/Table";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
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
        nama_direktur: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK
            header="Lembaga Penyalur"
            title="Daftar Lembaga Penyalur"
            secondTitle="Lihat Detil Lembaga Penyalur"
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
                                    <b>Detail Lembaga Penyalur </b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Nama Lembaga Penyalur",
                                        key: "nama_lembaga_penyalur",
                                    },
                                    {
                                        label: "Alamat Lembaga Penyalur",
                                        key: "alamat_lembaga_penyalur",
                                    },
                                    {
                                        label: "Nama PIC",
                                        key: "nama_pic",
                                    },
                                    {
                                        label: "Nama Direktur Utama",
                                        key: "nama_direktur",
                                    },
                                    {
                                        label: "Nomor Kontak PIC",
                                        key: "nomor_telepone",
                                    },
                                    {
                                        label: "Nama Akun Rekening",
                                        key: "nama_akun_rekening",
                                    },
                                    {
                                        label: "Nama Bank",
                                        key: "nama_bank",
                                    },
                                    {
                                        label: "NPWP",
                                        key: "npwp",
                                    },
                                    {
                                        label: "NIB",
                                        key: "nib",
                                    },
                                    {
                                        label: "Deskripsi",
                                        key: "prihal",
                                    },
                                ]}
                                data={{
                                    nama_lembaga_penyalur:
                                        details.nama_lembaga_penyalur,
                                    alamat_lembaga_penyalur:
                                        details.alamat_lembaga_penyalur,
                                    nama_pic: details.nama_pic,
                                    nama_direktur: details.nama_direktur,
                                    nomor_telepone: details.nomor_telepone,
                                    nama_akun_rekening:
                                        details.nama_akun_rekening,
                                    nama_bank: details.nama_bank,
                                    prihal: details.prihal,
                                    npwp: details.npwp,
                                    nib: details.nib,
                                }}
                            />
                            <div
                                className="col-12 px-0 py-3 text-center"
                                style={{ overflow: "hidden" }}
                            >
                                <svg
                                    width="100%"
                                    height="1" // Adjust height if needed
                                    viewBox="0 0 100 1" // Enhanced viewBox
                                    preserveAspectRatio="none" // Ensures the line stretches to fit the container
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <line
                                        y1="0.5"
                                        x2="100"
                                        y2="0.5"
                                        stroke="#C6C6C9"
                                        stroke-dasharray="1 1"
                                    />
                                </svg>
                            </div>
                            <div className="col-12 px-0">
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
