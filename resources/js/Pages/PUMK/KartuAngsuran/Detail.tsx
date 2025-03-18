import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import Table from "@/Components/PUMK/Components/Table/Main/Table";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import {
    TableColumnDetailAngsuran,
    TableColumnJadwalAngsuran,
    TableColumnJadwalAngsuranViewOnly,
} from "@/Modules/PUMK";
import { toCurrency } from "@/Utils/utils";
import React, { useEffect, useState } from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        tahun_penyaluran: string;
        nama_lembaga_penyalur: string;
        suku_bunga: string;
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
            titleLinks={[`${RoutePUMK.KartuAngsuranView}`]}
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
                                Draft Kartu Angsuran
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Kartu Angsuran Selesai
                            </button>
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
                                        label: "Tahun Penyaluran",
                                        key: "tahun_penyaluran",
                                    },
                                    {
                                        label: "Nama Lembaga Penyalur",
                                        key: "nama_lembaga_penyalur",
                                    },
                                    {
                                        label: "Suku Bunga",
                                        key: "suku_bunga",
                                    },
                                    {
                                        label: "Jumlah Anggaran PUMK",
                                        key: "jumlah_anggaran_pumk",
                                    },
                                    {
                                        label: "Jangka Waktu Pembayaran",
                                        key: "jangka_waktu_pembayaran",
                                    },
                                    {
                                        label: "Periode Pembayaran Angsuran",
                                        key: "angsuran",
                                    },
                                    {
                                        label: "Grace Period Penyaluran",
                                        key: "grace_periode",
                                    },
                                    {
                                        label: "Total Pembayaran ke SMI",
                                        key: "total_bayar_ke_SMI",
                                    },
                                ]}
                                data={{
                                    tahun_penyaluran: details.tahun_penyaluran,
                                    nama_lembaga_penyalur:
                                        details.nama_lembaga_penyalur,
                                    suku_bunga: details.suku_bunga,
                                    jumlah_anggaran_pumk:
                                        details.jumlah_anggaran_pumk,
                                    jangka_waktu_pembayaran:
                                        details.jangka_waktu_pembayaran,
                                    angsuran: details.angsuran,
                                    grace_periode: details.grace_periode,
                                    total_bayar_ke_SMI:
                                        details.total_bayar_ke_SMI,
                                }}
                                toCurrencyColumn={[
                                    "jumlah_anggaran_pumk",
                                    "total_bayar_ke_SMI",
                                ]}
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
                                            <div className="text-left fs-9 fw-bold">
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
                                            <div className="text-left fs-9 fw-bold">
                                                <i>(Dalam rupiah)</i>
                                            </div>
                                            <Table
                                                linkDetail={""}
                                                columns={
                                                    TableColumnJadwalAngsuranViewOnly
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
