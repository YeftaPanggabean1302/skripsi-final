import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import { CardNested } from "@/Components/PUMK/Components/Cards/CardNested";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import TableReminderCovenantPUMK from "@/Components/PUMK/Components/Table/TableReminderCovenantPUMK";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { TableColumnReminderCovenant } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React from "react";

interface DetailProps {
    detail: {
        status: string;
        id: number;
        nama_covenant: string;
        tahun_penyaluran: string;
        nama_lembaga: string;
        lembaga_penyaluran_details_id: string;
        sektor_penyaluran_id: string;
        sektor_penyaluran: string;
        perjanjian_kerjasama_id: string;
        nomor_pks: string;
        tanggal_pks: string;
        pasal: string;
        periode: string;
        nama_dokumen: string;
        tanggal_mulai: string;
        tanggal_akhir: string;
    };
    can_be_deleted?: boolean;
}

const Detail = ({ detail, can_be_deleted }: DetailProps) => {
    return (
        <MainPUMK
            header="Covenant"
            title="Daftar Covenant"
            secondTitle="Lihat Detil Covenant"
            titleLinks={[`${RoutePUMK.Covenant}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Covenant : </label>
                        {detail.status == "draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Selesai
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        {PermissionCheck([
                            PermissionPUMK.pumkCovenantEdit.toString(),
                        ]) && (
                            <EditButton
                                label={" Covenant"}
                                addClass="ml-2"
                                url={`${RoutePUMK.EditCovenant}/${detail.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkCovenantEdit.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.CovenantDelete}/${detail.id}`}
                                redirectUrl={`${RoutePUMK.Covenant}`}
                                disabled={!can_be_deleted}
                            />
                        )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader>
                            <div className="row">
                                <div className="col-12 mb-4">
                                    <label
                                        style={{
                                            color: "var(--primary-pumk)",
                                            fontSize: "x-large",
                                        }}
                                    >
                                        <b>Detil Covenant</b>
                                    </label>
                                </div>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Nama Covenant",
                                        key: "nama_covenant",
                                    },
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun_penyaluran",
                                    },
                                    {
                                        label: "Nama Lembaga Penyalur",
                                        key: "nama_lembaga",
                                    },
                                    {
                                        label: "Nomor PKS / Surat Pernyataan",
                                        key: "nomor_pks",
                                    },
                                    {
                                        label: "Tanggal PKS",
                                        key: "tanggal_pks",
                                    },
                                    {
                                        label: "Pasal / Nomor",
                                        key: "pasal",
                                    },
                                    {
                                        label: "Periode",
                                        key: "periode",
                                    },
                                    {
                                        label: "Jenis Dokumen",
                                        key: "nama_dokumen",
                                    },
                                ]}
                                data={{
                                    nama_covenant: detail.nama_covenant,
                                    tahun_penyaluran: detail.tahun_penyaluran,
                                    nama_lembaga: detail.nama_lembaga,
                                    nomor_pks: detail.nomor_pks,
                                    tanggal_pks: detail.tanggal_pks,
                                    pasal: detail.pasal,
                                    periode: detail.periode,
                                    nama_dokumen: detail.nama_dokumen,
                                }}
                            />
                        </CardNoHeader>
                    </div>

                    <div className="col-12">
                        <CardNested formTitle="Reminder" addClass="shadow">
                            <TableReminderCovenantPUMK
                                linkDetail=""
                                columns={TableColumnReminderCovenant}
                                apiEndpoint={
                                    `${EndPointRoutePumk.CovenantReminderList}` +
                                    `/${detail.id}`
                                }
                                yearFormatColumn={["tahun_penyaluran"]}
                                showSearch={false}
                                showYearFilter={false}
                                showStatusFilter={false}
                                showButtonAdd={false}
                                isPagination={false}
                            />
                        </CardNested>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Covenant"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.CovenantGetHistory}/${detail.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
