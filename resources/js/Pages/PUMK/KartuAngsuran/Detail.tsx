import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import Table from "@/Components/PUMK/Components/TableAno/KartuAngsuran/Table";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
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
    return (
        <MainPUMK
            title="Master Kartu Angsuran"
            secondTitle="Detail Kartu Angsuran"
        >
            <div className="col-10">
                <div className="col-6">
                    <label>Status Kartu Angsuran : </label>
                    {details.status == "draft" ? (
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            Draft Kartu Angsuran
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="btn btn-success btn-sm ml-2"
                            style={{ pointerEvents: "none" }}
                        >
                            Kartu Angsuran Selesai
                        </button>
                    )}
                </div>
                <div className="col-6 d-flex justify-content-end"></div>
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
                                        <strong>Suku Bunga</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.suku_bunga}</label>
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
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Jangka Waktu (Bulan)</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {details.jangka_waktu_pembayaran}
                                    </label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>
                                            Periode Pembayaran Angsuran (Bulan)
                                        </strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.angsuran}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Grace Period Penyaluran</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>{details.grace_periode}</label>
                                </div>
                            </div>
                            <div className="form-group row">
                                <div className="col-6">
                                    <label>
                                        <strong>Total Pembayaran ke SMI</strong>
                                    </label>
                                </div>
                                <div className="col-6">
                                    <label>
                                        {toCurrency(details.total_bayar_ke_SMI)}
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 col-12">
                            <ul
                                className="nav nav-tabs"
                                id="myTab"
                                role="tablist"
                            >
                                <li className="nav-item">
                                    <a
                                        className="nav-link active show font-weight-bold"
                                        id="home-tab"
                                        data-toggle="tab"
                                        href="#home"
                                        role="tab"
                                        aria-controls="home"
                                        aria-selected="true"
                                    >
                                        Tabel Detail Angsuran
                                    </a>
                                </li>
                                <li className="nav-item ">
                                    <a
                                        className="nav-link font-weight-bold"
                                        id="profile-tab"
                                        data-toggle="tab"
                                        href="#profile"
                                        role="tab"
                                        aria-controls="profile"
                                        aria-selected="false"
                                    >
                                        Tabel Jadwal Angsuran
                                    </a>
                                </li>
                            </ul>
                            <div className="tab-content p-1" id="myTabContent">
                                <div
                                    className="tab-pane fade active show"
                                    id="home"
                                    role="tabpanel"
                                    aria-labelledby="home-tab"
                                >
                                    <Table
                                        id={`${details.id}`}
                                        linkAdd={``}
                                        linkDetail={``}
                                        columns={TableColumnDetailAngsuran}
                                        apiEndpoint={`${EndPointRoutePumk.KartuAngsuranDetailAngsuran}/${details.id}`}
                                        showYearFilter={false}
                                        showButtonAdd={false}
                                        showSearch={false}
                                        addClassTable="table-bordered shadow-none table-responsive"
                                        header={details.suku_bunga}
                                        toCurrencyColumn={[
                                            "pokok",
                                            "bunga",
                                            "nilai_angsuran_per_bulan",
                                            "jasa_admin_porsi_BUMN",
                                            "jasa_admin_porsi_BAV_PMVD",
                                            "total_bayar_ke_SMI",
                                            "sisa_pokok",
                                        ]}
                                    />
                                </div>
                                <div
                                    className="tab-pane fade"
                                    id="profile"
                                    role="tabpanel"
                                    aria-labelledby="profile-tab"
                                >
                                    <Table
                                        linkAdd={``}
                                        linkDetail={``}
                                        columns={
                                            TableColumnJadwalAngsuranViewOnly
                                        }
                                        apiEndpoint={`${EndPointRoutePumk.KartuAngsuranDetailJadwal}/${details.id}`}
                                        showYearFilter={false}
                                        showButtonAdd={false}
                                        showSearch={false}
                                        addClassTable="table-bordered shadow-none table-responsive"
                                        header={details.suku_bunga}
                                        toCurrencyColumn={[
                                            "pokok",
                                            "bunga",
                                            "nilai_angsuran_per_bulan",
                                            "jasa_admin_porsi_BUMN",
                                            "jasa_admin_porsi_BAV_PMVD",
                                            "total_bayar_ke_SMI",
                                            "sisa_pokok",
                                        ]}
                                        dateFormatColumn={["jatuh_tempo"]}
                                    />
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
        </MainPUMK>
    );
};

export default Detail;
