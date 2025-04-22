import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
// import Table from "@/Components/PUMK/Components/TableAno/KartuAngsuran/Table";
import Table from "@/Components/PUMK/Components/Table/Main/Table";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { PeriodePembayaran } from "@/Enums/PeriodePembayaran";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import {
    TableColumnDetailAngsuran,
    TableColumnJadwalAngsuran,
} from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { toCurrency } from "@/Utils/utils";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        tahun_penyaluran: string;
        nama_lembaga_penyalur: string;
        suku_bunga: string;
        persentase_jasa_admin_porsi_BUMN: number;
        persentase_jasa_admin_porsi_BAV_PMVD: number;
        jumlah_anggaran_pumk: string;
        jangka_waktu_pembayaran: string;
        angsuran: string;
        grace_periode: string;
        total_bayar_ke_SMI: string;
        deleteable: boolean;
    };
}

const Detail = ({ details }: DetailProps) => {
    const [activeTab, setActiveTab] = React.useState("detail_angsuran");

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <MainPUMK
            header="Kartu Angsuran"
            title="Daftar Kartu Angsuran"
            secondTitle="Lihat Detil Kartu Angsuran"
            titleLinks={[`${RoutePUMK.KartuAngsuran}`]}
        >
            <DetailPUMK>
                <div className="col-10">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Kartu Angsuran : </label>
                        {details.status == "draft" ? (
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
                            PermissionPUMK.pumkKartuAngsuranEdit.toString(),
                        ]) && (
                            <EditButton
                                label={"Kartu Angsuran"}
                                addClass="ml-2"
                                url={`${RoutePUMK.EditKartuAngsuran}/${details.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkKartuAngsuranDelete.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.KartuAngsuranDelete}/${details.id}`}
                                redirectUrl={`${RoutePUMK.KartuAngsuran}`}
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
                                    <b>Detil Kartu Angsuran</b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        key: "tahun_penyaluran",
                                        label: "Tahun Penyaluran",
                                    },
                                    {
                                        key: "nama_lembaga_penyalur",
                                        label: "Nama Lembaga Penyalur",
                                    },
                                    {
                                        key: "suku_bunga",
                                        label: "Suku Bunga",
                                    },
                                    {
                                        key: "jumlah_anggaran_pumk",
                                        label: "Jumlah Anggaran PUMK (Rp)",
                                    },
                                    {
                                        key: "persentase_jasa_admin_porsi_BUMN",
                                        label: "Persentase Jasa Admin PT SMI",
                                    },
                                    {
                                        key: "persentase_jasa_admin_porsi_BAV_PMVD",
                                        label: "Persentase Jasa Admin Penyalur",
                                    },
                                    {
                                        key: "jangka_waktu_pembayaran",
                                        label: "Jangka Waktu Pembayaran",
                                    },
                                    {
                                        key: "angsuran",
                                        label: "Periode Pembayaran Angsuran",
                                    },
                                    {
                                        key: "grace_periode",
                                        label: "Grace Periode",
                                    },
                                    {
                                        key: "total_bayar_ke_SMI",
                                        label: "Total Bayar ke SMI (Rp)",
                                    },
                                ]}
                                data={{
                                    tahun_penyaluran: details.tahun_penyaluran,
                                    nama_lembaga_penyalur:
                                        details.nama_lembaga_penyalur,
                                    suku_bunga: details.suku_bunga,
                                    persentase_jasa_admin_porsi_BUMN:
                                        details.persentase_jasa_admin_porsi_BUMN +
                                        "%",
                                    persentase_jasa_admin_porsi_BAV_PMVD:
                                        details.persentase_jasa_admin_porsi_BAV_PMVD +
                                        "%",
                                    jumlah_anggaran_pumk: toCurrency(
                                        details.jumlah_anggaran_pumk,
                                    ),
                                    jangka_waktu_pembayaran:
                                        details.jangka_waktu_pembayaran,
                                    angsuran:
                                        Object.values(PeriodePembayaran).find(
                                            (p: any) =>
                                                p.value === details.angsuran,
                                        )?.label || details.angsuran,
                                    grace_periode: details.grace_periode,
                                    total_bayar_ke_SMI: toCurrency(
                                        details.total_bayar_ke_SMI,
                                    ),
                                }}
                            />
                            <div className="mt-4 col-12 px-0">
                                <div className="tabbable-line">
                                    <ul className="nav nav-tabs ">
                                        <li
                                            onClick={() =>
                                                handleTabClick(
                                                    "detail_angsuran",
                                                )
                                            }
                                            className={
                                                activeTab === "detail_angsuran"
                                                    ? "active"
                                                    : ""
                                            }
                                        >
                                            <a
                                                href="#tab_default_1"
                                                data-toggle="tab"
                                            >
                                                {activeTab ===
                                                "detail_angsuran" ? (
                                                    <b>Tabel Detail Angsuran</b>
                                                ) : (
                                                    "Tabel Detail Angsuran"
                                                )}
                                            </a>
                                        </li>
                                        <li
                                            onClick={() =>
                                                handleTabClick(
                                                    "jadwal_angsuran",
                                                )
                                            }
                                            className={
                                                activeTab === "jadwal_angsuran"
                                                    ? "active"
                                                    : ""
                                            }
                                        >
                                            <a
                                                href="#tab_default_2"
                                                data-toggle="tab"
                                            >
                                                {activeTab ===
                                                "jadwal_angsuran" ? (
                                                    <b>Tabel Jadwal Angsuran</b>
                                                ) : (
                                                    "Tabel Jadwal Angsuran"
                                                )}
                                            </a>
                                        </li>
                                    </ul>
                                    <div className="tab-content">
                                        <div
                                            className="tab-pane active"
                                            id="tab_default_1"
                                        >
                                            <div className="text-left fs-10 mb-2">
                                                <i>(Dalam rupiah)</i>
                                            </div>
                                            <Table
                                                linkDetail={``}
                                                columns={
                                                    TableColumnDetailAngsuran
                                                }
                                                apiEndpoint={`${EndPointRoutePumk.KartuAngsuranDetailAngsuran}/${details.id}`}
                                                showYearFilter={false}
                                                showEntries={false}
                                                addClassTable="table-bordered shadow-none table-responsive"
                                                toCurrencyColumn={[]}
                                                toCurrencyOnlyColumn={[
                                                    "pokok",
                                                    "bunga",
                                                    "nilai_angsuran_per_bulan",
                                                    "jasa_admin_porsi_BUMN",
                                                    "jasa_admin_porsi_BAV_PMVD",
                                                    "total_bayar_ke_SMI",
                                                    "sisa_pokok",
                                                ]}
                                                dateFormatColumn={[""]}
                                                yearFormatColumn={[""]}
                                            />
                                        </div>

                                        <div
                                            className="tab-pane"
                                            id="tab_default_2"
                                        >
                                            <div className="text-left fs-10 mb-2">
                                                <i>(Dalam rupiah)</i>
                                            </div>
                                            <Table
                                                linkDetail={``}
                                                columns={
                                                    TableColumnJadwalAngsuran
                                                }
                                                apiEndpoint={`${EndPointRoutePumk.KartuAngsuranDetailJadwal}/${details.id}`}
                                                showYearFilter={false}
                                                showEntries={false}
                                                addClassTable="table-bordered shadow-none table-responsive"
                                                toCurrencyColumn={[]}
                                                toCurrencyOnlyColumn={[
                                                    "pokok",
                                                    "bunga",
                                                    "nilai_angsuran_per_bulan",
                                                    "jasa_admin_porsi_BUMN",
                                                    "jasa_admin_porsi_BAV_PMVD",
                                                    "total_bayar_ke_SMI",
                                                    "sisa_pokok",
                                                ]}
                                                dateFormatColumn={[
                                                    "jatuh_tempo",
                                                ]}
                                                yearFormatColumn={[""]}
                                                modules="kartu_angsuran_jadwal"
                                                modalHeader="Upload Bukti Bayar"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardNoHeader>
                    </div>
                </div>
                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"kartu Angsuran"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.KartuAngsuranGetHistory}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
