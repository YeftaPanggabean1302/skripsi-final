import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import { CardNested } from "@/Components/TJSL/Components/Cards/CardNested";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React from "react";
import TableReminderCovenantTJSL from "@/Components/TJSL/Components/Table/TableReminderCovenantTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";

interface DetailProps {
    detail: {
        status: string;
        id: number;
        nama_covenant: string;
        nomor_proposal: string;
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
        jenis_dokumen: string;
    };
    can_be_deleted?: boolean;
}

const Detail = ({ detail, can_be_deleted }: DetailProps) => {
    return (
        <MainTJSL
            header="Covenant"
            title="Daftar Covenant"
            secondTitle="Lihat Detil Covenant"
            titleLinks={[`${RouteTJSL.Covenant}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Covenant : </label>
                        {detail.status == "Draft" && (
                            <button
                                type="button"
                                className="badge badge-warning-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        )}

                        {detail.status == "Selesai" && (
                            <button
                                type="button"
                                className="badge badge-success-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Selesai
                            </button>
                        )}

                        {detail.status == "Diproses" && (
                            <button
                                type="button"
                                className="badge badge-secondary-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Diproses
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        {PermissionCheck([
                            PermissionTJSL.tjslCovenantsEdit.toString(),
                        ]) && (
                            <EditButton
                                label={" Covenant"}
                                addClass="ml-2"
                                url={`${RouteTJSL.EditCovenant}/${detail.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionTJSL.tjslCovenantsDelete.toString(),
                        ]) &&
                            detail.status != "Selesai" &&
                            !can_be_deleted && (
                                <DeleteButton
                                    addClass="ml-2"
                                    apiUrl={`${EndPointRouteTJSL.CovenantDelete}/${detail.id}`}
                                    redirectUrl={`${RouteTJSL.Covenant}`}
                                />
                            )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader>
                            <div className="row">
                                <div className="col-12 mb-4">
                                    <label
                                        style={{
                                            color: "var(--primary-tjsl)",
                                            fontSize: "x-large",
                                        }}
                                    >
                                        <b>Detil Covenant</b>
                                    </label>
                                </div>
                            </div>
                            <VerticalTableTJSL
                                labels={[
                                    {
                                        label: "Nama Covenant",
                                        key: "nama_covenant",
                                    },
                                    {
                                        label: "Nomor Proposal",
                                        key: "nomor_proposal",
                                    },
                                    {
                                        label: "Nama Lembaga Penerima",
                                        key: "nama_lembaga_penerima",
                                    },
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun_penyaluran",
                                    },
                                    {
                                        label: "Nomor PKS / Surat Pernyataan",
                                        key: "nomor_pks_surat_pernyataan",
                                    },
                                    {
                                        label: "Sektor Penyaluran",
                                        key: "sektor_penyaluran",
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
                                        key: "jenis_dokumen",
                                    },
                                ]}
                                data={{
                                    nama_covenant: detail.nama_covenant,
                                    nomor_proposal: detail.nomor_proposal,
                                    tahun_penyaluran: detail.tahun_penyaluran,
                                    nama_lembaga_penerima: detail.nama_lembaga,
                                    sektor_penyaluran: detail.sektor_penyaluran,
                                    nomor_pks_surat_pernyataan:
                                        detail.nomor_pks,
                                    tanggal_pks: detail.tanggal_pks,
                                    pasal: detail.pasal,
                                    periode: detail.periode,
                                    jenis_dokumen: detail.jenis_dokumen,
                                }}
                            />
                        </CardNoHeader>
                    </div>

                    <div className="col-12">
                        <CardNested
                            formTitle="Reminder"
                            addClass="shadow"
                            style={{ minHeight: "400px" }}
                        >
                            <TableReminderCovenantTJSL
                                apiEndpoint={`${EndPointRouteTJSL.CovenantReminderList}/${detail.id}`}
                                covenantId={detail.id}
                                approveSection={PermissionCheck([
                                    PermissionTJSL.tjslCovenantsApprove.toString(),
                                ])}
                                onAfterAction={() => window.location.reload()}
                            />
                        </CardNested>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Covenant"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.CovenantHistoryLog}/${detail.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
