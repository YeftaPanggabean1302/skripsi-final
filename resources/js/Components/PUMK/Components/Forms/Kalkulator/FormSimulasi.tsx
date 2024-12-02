import React, { useState } from "react";
import InputDecimalNumberBadge from "../InputDecimalNumberBadge";
import "../../../../../../css/tab-pane.css";

const FormSimulasi = () => {
    const [activeTab, setActiveTab] = useState("kalkulator_ekonomi");

    // Function to handle tab change
    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <>
            <div className="tabbable-line" style={{ padding: "1em" }}>
                <ul className="nav nav-tabs ">
                    <li
                        onClick={() => handleTabClick("kalkulator_ekonomi")}
                        className={
                            activeTab == "kalkulator_ekonomi" ? "active" : ""
                        }
                    >
                        <a href="#tab_default_1" data-toggle="tab">
                            Tabel Kalkulator Ekonomi
                        </a>
                    </li>
                    <li
                        onClick={() => handleTabClick("tabel_output")}
                        className={activeTab == "tabel_output" ? "active" : ""}
                    >
                        <a href="#tab_default_2" data-toggle="tab">
                            Tabel Output
                        </a>
                    </li>
                </ul>
                <div className="tab-content">
                    <div className="tab-pane active" id="tab_default_1">
                        <div className="d-flex justify-content-between pt-4">
                            <h5>Ikhtisar Keuangan</h5>
                            <button type="button" className="btn btn-primary">
                                Tambah Kolom
                            </button>
                        </div>
                        <div className="row p-2"></div>
                        {/* Pertumbuhan Laba Usaha */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Pertumbuhan Laba Usaha</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_laba_usaha"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_laba_usaha"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_laba_usaha"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                />
                            </div>
                            <hr />
                        </div>
                        {/* Pertumbuhan Laba Bersih */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Pertumbuhan Laba Bersih</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_laba_bersih"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_laba_bersih"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_laba_bersih"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                />
                            </div>
                        </div>
                        {/* Current Ratio */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Current Ratio</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"current_ratio"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"current_ratio"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"current_ratio"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* Debt to Equity Ratio (Gearing Factors) */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>
                                        Debt to Equity Ratio (Gearing Factors)
                                    </strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"debt_to_equity_ratio"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"debt_to_equity_ratio"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"debt_to_equity_ratio"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* Pertumbuhan Assets */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Pertumbuhan Assets (%)</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_assets"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_assets"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_assets"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* Pertumbuhan Equity */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Pertumbuhan Equity</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_equity"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_equity"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_equity"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* Porsi Pembiayaan Anjak Piutang */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>
                                        Porsi Pembiayaan Anjak Piutang (%)
                                    </strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"porsi_pembiayaan_anjak_piutang"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"porsi_pembiayaan_anjak_piutang"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"porsi_pembiayaan_anjak_piutang"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* Porsi Piutang Usaha */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Porsi Piutang Usaha (%)</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"porsi_piutang_usaha"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"porsi_piutang_usaha"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"porsi_piutang_usaha"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* Pertumbuhan Anjak Piutang */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Pertumbuhan Anjak Piutang</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_anjak_piutang"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_anjak_piutang"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_anjak_piutang"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* Pertumbuhan Pembiayaan Konsumen */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>
                                        Pertumbuhan Pembiayaan Konsumen
                                    </strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_pembiayaan_konsumen"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_pembiayaan_konsumen"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_pembiayaan_konsumen"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* Total Lending Out */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Total Lending Out</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_lending_out"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_lending_out"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_lending_out"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* Pertumbuhan Lending Out */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Pertumbuhan Lending Out</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_lending_out"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_lending_out"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"pertumbuhan_lending_out"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* ROE */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>ROE</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"roe"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"roe"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"roe"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>
                        {/* ROA */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>ROA</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"roa"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"roa"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"roa"}
                                    badge={"%"}
                                    badgePosition={"back"}
                                    readOnly
                                />
                            </div>
                        </div>

                        <div className="d-flex justify-content-between py-4">
                            <h5>Aktiva</h5>
                        </div>
                        <div
                            className="row p-2"
                            style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-3"></div>
                            <div className="col-3 text-center">
                                <label>
                                    <strong>Audit Tanggal</strong>
                                </label>
                            </div>
                            <div className="col-3 text-center">
                                <label>
                                    <strong>Audit Tanggal</strong>
                                </label>
                            </div>
                            <div className="col-3 text-center">
                                <label>
                                    <strong>Tipe Tanggal</strong>
                                </label>
                            </div>
                            <hr />
                        </div>
                        {/* Kas, Bank Dan Deposito */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Kas, Bank Dan Deposito</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"kas_bank_dan_deposito"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"kas_bank_dan_deposito"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"kas_bank_dan_deposito"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <hr />
                        </div>
                        {/* Penanaman Netto Guna Usaha */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Penanaman Netto Guna Usaha</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"penanaman_netto_guna_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"penanaman_netto_guna_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"penanaman_netto_guna_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>
                        {/* Pitungan Usaha */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Piutang Usaha</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"piutang_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"piutang_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"piutang_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>
                        {/* Piutang dan Lain-lain */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Piutang dan lain-lain</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"piutang_dan_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"piutang_dan_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"piutang_dan_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>
                        {/* Uang Muka */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Uang Muka</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"uang_muka"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"uang_muka"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"uang_muka"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>
                        {/* Aktiva Pajak Tangguhan */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Aktiva Pajak Tangguhan</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_pajak_tangguhan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_pajak_tangguhan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_pajak_tangguhan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>
                        {/* Aktiva Lancar Lainnya */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Aktiva Lancar Lainnya</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lancar_lainnya"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lancar_lainnya"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lancar_lainnya"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>
                        {/* Total Aktiva Lancar */}
                        <div
                            className="row p-2 underline"
                            style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-3">
                                <label>
                                    <strong>Total Aktiva Lancar</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva_lancar"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva_lancar"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva_lancar"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>
                        {/* Aktiva Tetap (net book value) */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>
                                        Aktiva Tetap (net book value)
                                    </strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_tetap"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_tetap"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_tetap"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>
                        {/* Aktiva Lain-lain */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Aktiva Lain-lain</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>
                        {/* Aktiva Lain-lain */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Aktiva Lain-lain</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                        </div>

                        {/* Piutang Kredit Jk Panjang */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Piutang Kredit Jk Panjang</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"piutang_kredit_jk_panjang"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"piutang_kredit_jk_panjang"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"piutang_kredit_jk_panjang"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <hr />
                        </div>
                        {/* Penyertaan */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Penyertaan</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"penyertaan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"penyertaan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"penyertaan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <hr />
                        </div>
                        {/* Total Aktiva Tetap */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Total Aktiva Tetap</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva_tetap"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva_tetap"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva_tetap"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <hr />
                        </div>
                        {/* TOTAL AKTIVA */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>TOTAL AKTIVA</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                />
                            </div>
                            <hr />
                        </div>

                        <div className="d-flex justify-content-between py-4">
                            <h5>Kewajiban & Modal</h5>
                        </div>
                        <div
                            className="row p-2"
                            style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-3"></div>
                            <div className="col-3 text-center">
                                <label>
                                    <strong>Audit Tanggal</strong>
                                </label>
                            </div>
                            <div className="col-3 text-center">
                                <label>
                                    <strong>Audit Tanggal</strong>
                                </label>
                            </div>
                            <div className="col-3 text-center">
                                <label>
                                    <strong>Audit Tanggal</strong>
                                </label>
                            </div>
                            <hr />
                        </div>

                        {/* Hutang Bank */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Hutang Bank</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_bank"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_bank_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_bank_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Hutang Usaha */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Hutang Usaha</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_usaha"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_usaha_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_usaha_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Hutang Lain-lain & biaya masih harus dibayar */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>
                                        Hutang Lain-lain & biaya masih harus
                                        dibayar
                                    </strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_lain_lain"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_lain_lain_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_lain_lain_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Hutang Pajak */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Hutang Pajak</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_pajak"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_pajak_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_pajak_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Total Kewajiban Jangka Pendek */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>
                                        Total Kewajiban Jangka Pendek
                                    </strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_kewajiban_jangka_pendek"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_kewajiban_jangka_pendek_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_kewajiban_jangka_pendek_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Cadangan Manfaat Karyawan */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Cadangan Manfaat Karyawan</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="cadangan_manfaat_karyawan"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="cadangan_manfaat_karyawan_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="cadangan_manfaat_karyawan_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Hutang Bank (Total Kewajiban Jangka Panjang) */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>
                                        Hutang Bank (Total Kewajiban Jangka
                                        Panjang)
                                    </strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_bank_jangka_panjang"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_bank_jangka_panjang_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hutang_bank_jangka_panjang_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* TOTAL KEWAJIBAN */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>TOTAL KEWAJIBAN</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_kewajiban"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_kewajiban_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_kewajiban_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Modal disetor */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Modal disetor</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="modal_disetor"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="modal_disetor_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="modal_disetor_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Laba Ditahan */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Laba Ditahan</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="laba_ditahan"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="laba_ditahan_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="laba_ditahan_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Saldo laba (rugi) */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Saldo laba (rugi)</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="saldo_laba_rugi"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="saldo_laba_rugi_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="saldo_laba_rugi_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Hak Pemegang Saham Minoritas */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>
                                        Hak Pemegang Saham Minoritas
                                    </strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hak_pemegang_saham_minoritas"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hak_pemegang_saham_minoritas_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="hak_pemegang_saham_minoritas_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* MODAL / EQUITY */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>MODAL / EQUITY</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="modal_equity"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="modal_equity_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="modal_equity_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* TOTAL KEWAJIBAN & MODAL */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>TOTAL KEWAJIBAN & MODAL</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_kewajiban_modal"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_kewajiban_modal_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_kewajiban_modal_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Check Balance */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Check Balance</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="check_balance"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="check_balance_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="check_balance_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        <div className="d-flex justify-content-between py-4">
                            <h5>LAPORAN LABA RUGI</h5>
                        </div>
                        <div
                            className="row p-2"
                            style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-3"></div>
                            <div className="col-3 text-center">
                                <label>
                                    <strong>Audit Tanggal</strong>
                                </label>
                            </div>
                            <div className="col-3 text-center">
                                <label>
                                    <strong>Audit Tanggal</strong>
                                </label>
                            </div>
                            <div className="col-3 text-center">
                                <label>
                                    <strong>Audit Tanggal</strong>
                                </label>
                            </div>
                            <hr />
                        </div>
                        {/* Interest Income */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Interest Income</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="interest_income"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="interest_income_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="interest_income_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Other Income from Operating */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Other Income from Operating</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_income_operating"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_income_operating_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_income_operating_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Total Operating Income */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Total Operating Income</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_operating_income"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_operating_income_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_operating_income_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Interest Expenses */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Interest Expenses</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="interest_expenses"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="interest_expenses_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="interest_expenses_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Operating Expenses */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Operating Expenses</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="operating_expenses"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="operating_expenses_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="operating_expenses_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Other Operating Expenses */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Other Operating Expenses</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_operating_expenses"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_operating_expenses_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_operating_expenses_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Total Operating Expenses */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Total Operating Expenses</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_operating_expenses"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_operating_expenses_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="total_operating_expenses_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Net Operating Income */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Net Operating Income</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="net_operating_income"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="net_operating_income_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="net_operating_income_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Other Income */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Other Income</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_income"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_income_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_income_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Other Expenses */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Other Expenses</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_expenses"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_expenses_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="other_expenses_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Non-operating Income (Expenses) */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>
                                        Non-operating Income (Expenses)
                                    </strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="non_operating_income_expenses"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="non_operating_income_expenses_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="non_operating_income_expenses_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* EBT */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>EBT</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="ebt"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="ebt_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="ebt_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Provision for Income Taxes */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Provision for Income Taxes</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="provision_income_taxes"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="provision_income_taxes_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="provision_income_taxes_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* Laba Kepemilikan Minoritas */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>Laba Kepemilikan Minoritas</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="laba_kepemilikan_minoritas"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="laba_kepemilikan_minoritas_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="laba_kepemilikan_minoritas_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>

                        {/* NET INCOME / PROFIT */}
                        <div className="row p-2 underline">
                            <div className="col-3">
                                <label>
                                    <strong>NET INCOME / PROFIT</strong>
                                </label>
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="net_income_profit"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="net_income_profit_2"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-3">
                                <InputDecimalNumberBadge
                                    name="net_income_profit_3"
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="tab-pane" id="tab_default_2"></div>
                </div>
            </div>
        </>
    );
};

export default FormSimulasi;
