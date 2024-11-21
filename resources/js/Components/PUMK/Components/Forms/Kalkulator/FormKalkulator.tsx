import React, { useState } from "react";
import InputDecimalNumberBadge from "../InputDecimalNumberBadge";
import "../../../../../../css/tab-pane.css";

const FormKalkulator = () => {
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
                    </div>
                    <div className="tab-pane" id="tab_default_2"></div>
                </div>
            </div>
        </>
    );
};

export default FormKalkulator;
