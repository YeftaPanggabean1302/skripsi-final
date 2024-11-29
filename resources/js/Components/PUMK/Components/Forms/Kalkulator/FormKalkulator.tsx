import React from "react";
import InputDecimalNumberBadge from "../InputDecimalNumberBadge";
import "../../../../../../css/tab-pane.css";
import InputForm from "../InputForms";
import {
    totalAktivaLancar,
    totalAktivaTetap,
    totalKewajibanJangkaPendek,
    totalKewajibanJangkaPanjang,
    totalModalEquity,
} from "../Kalkulator/Utils/Formula";

const FormKalkulator = ({ formState, setFormState }) => {
    const handleInputChange = (name, value) => {
        const totalAktivaLancarList = [
            "kas_bank_dan_deposito",
            "penanaman_netto_guna_usaha",
            "piutang_usaha",
            "piutang_lain_lain",
            "uang_muka",
            "aktiva_pajak_tangguhan",
            "aktiva_lancar_lainnya",
        ];

        const totalAktivaTetapList = [
            "total_aktiva_tetap_netbook_value",
            "aktiva_lain_lain",
            "piutang_kredit_jangka_panjang",
            "penyertaan",
        ];

        const totalKewajibanJangkaPendekList = [
            "hutang_bank_jangka_pendek",
            "hutang_usaha",
            "hitung_lain_lain_dan_biaya_masih_harus_di_bayar",
            "hutang_pajak",
        ];

        const totalKewajibanJangkaPanjangList = [
            "cadangan_manfaat_karyawan",
            "hutang_bank_jangka_panjang",
        ];

        const totalModalEquityList = [
            "modal_disetor",
            "laba_ditahan",
            "saldo_laba_rugi",
            "hak_pemegang_saham_minoritas",
        ];

        // Update the form state with the new value
        setFormState((prevState) => {
            const newKalkulator = {
                ...prevState.kalkulator,
                [name]: value === "" ? "0" : value,
            };

            // Calculate total Aktiva Lancar
            if (totalAktivaLancarList.includes(name) && value !== "NaN") {
                const totalAktivaLancarSum = totalAktivaLancar(
                    name,
                    value === "" ? "0" : value,
                );
                newKalkulator.total_aktiva_lancar = totalAktivaLancarSum;
            }

            // Calculate total Aktiva Tetap
            if (totalAktivaTetapList.includes(name) && value !== "NaN") {
                const totalAktivaTetapSum = totalAktivaTetap(
                    name,
                    value === "" ? "0" : value,
                );
                newKalkulator.total_aktiva_tetap = totalAktivaTetapSum;
            }

            // Calculate total Aktiva
            newKalkulator.total_aktiva =
                (newKalkulator.total_aktiva_lancar || 0) +
                (newKalkulator.total_aktiva_tetap || 0);

            // Calculate Total Kewajiban Jangka Pendek
            if (
                totalKewajibanJangkaPendekList.includes(name) &&
                value !== "NaN"
            ) {
                const totalKewajibanJangkaPendekSum =
                    totalKewajibanJangkaPendek(
                        name,
                        value === "" ? "0" : value,
                    );

                newKalkulator.total_kewajiban_jangka_pendek =
                    totalKewajibanJangkaPendekSum;
            }

            if (
                totalKewajibanJangkaPanjangList.includes(name) &&
                value !== "NaN"
            ) {
                const totalKewajibanJangkaPanjangSum =
                    totalKewajibanJangkaPanjang(
                        name,
                        value === "" ? "0" : value,
                    );

                newKalkulator.total_kewajiban_jangka_panjang =
                    totalKewajibanJangkaPanjangSum;
            }

            newKalkulator.total_kewajiban =
                (newKalkulator.total_kewajiban_jangka_pendek || 0) +
                (newKalkulator.total_kewajiban_jangka_panjang || 0);

            // Calculate Total Modal / Equity
            if (totalModalEquityList.includes(name) && value !== "NaN") {
                const totalModalEquitySum = totalModalEquity(
                    name,
                    value === "" ? "0" : value,
                );

                newKalkulator.modal_equity = totalModalEquitySum;
            }

            newKalkulator.total_kewajiban_modal =
                (newKalkulator.total_kewajiban || 0) +
                (newKalkulator.modal_equity || 0);

            newKalkulator.check_balance = (newKalkulator.total_aktiva || 0) - 0;

            return {
                ...prevState,
                kalkulator: newKalkulator,
            };
        });
    };

    const [activeTab, setActiveTab] = React.useState("kalkulator_ekonomi");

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
                            activeTab === "kalkulator_ekonomi" ? "active" : ""
                        }
                    >
                        <a href="#tab_default_1" data-toggle="tab">
                            {activeTab === "kalkulator_ekonomi" ? (
                                <b>Tabel Kalkulator Ekonomi</b>
                            ) : (
                                "Tabel Kalkulator Ekonomi"
                            )}
                        </a>
                    </li>
                    <li
                        onClick={() => handleTabClick("tabel_output")}
                        className={activeTab === "tabel_output" ? "active" : ""}
                    >
                        <a href="#tab_default_2" data-toggle="tab">
                            {activeTab === "tabel_output" ? (
                                <b>Tabel Output</b>
                            ) : (
                                "Tabel Output"
                            )}
                        </a>
                    </li>
                </ul>
                <div className="tab-content">
                    <div className="tab-pane active" id="tab_default_1">
                        {/* AKTIVA */}
                        <div className="d-flex justify-content-between py-4">
                            <h5>Aktiva</h5>
                        </div>
                        <div
                            className="row p-2"
                            style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <strong>Nominal</strong>
                                </label>
                            </div>
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <strong>Nominal</strong>
                                </label>
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Kas, Bank Dan Deposito</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"kas_bank_dan_deposito"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .kas_bank_dan_deposito || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "kas_bank_dan_deposito",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Penyertaan</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"penyertaan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.penyertaan || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("penyertaan", value)
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Penanaman Netto Guna Usaha</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"penanaman_netto_guna_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .penanaman_netto_guna_usaha || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "penanaman_netto_guna_usaha",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label> Aktiva Tetap (Netbook Value)</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva_tetap_netbook_value"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .total_aktiva_tetap_netbook_value ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "total_aktiva_tetap_netbook_value",
                                            value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Piutang Usaha</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"piutang_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.piutang_usaha ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "piutang_usaha",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Aktiva Lain-lain</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.aktiva_lain_lain ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "aktiva_lain_lain",
                                            value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Piutang Lain-Lain</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"piutang_lain_lain"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .piutang_lain_lain || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "piutang_lain_lain",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Piutang Kredit JK Panjang</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"piutang_kredit_jangka_panjang"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .piutang_kredit_jangka_panjang ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "piutang_kredit_jangka_panjang",
                                            value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Uang Muka</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"uang_muka"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.uang_muka || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("uang_muka", value)
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Total Aktiva Lancar</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva_lancar"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .total_aktiva_lancar || "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Aktiva Pajak Tangguhan</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"aktiva_pajak_tangguhan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .aktiva_pajak_tangguhan || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "aktiva_pajak_tangguhan",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Total Aktiva Tetap</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva_tetap"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .total_aktiva_tetap || "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Aktiva Lancar Lainnya</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"aktiva_lancar_lainnya"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .aktiva_lancar_lainnya || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "aktiva_lancar_lainnya",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Total Aktiva</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_aktiva"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.total_aktiva || "0"
                                    }
                                />
                            </div>
                        </div>

                        {/* Kewajiban & Modal */}
                        <div className="d-flex justify-content-between py-4">
                            <h5>Kewajiban & Modal</h5>
                        </div>
                        <div
                            className="row p-2"
                            style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <strong>Nominal</strong>
                                </label>
                            </div>
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <strong>Nominal</strong>
                                </label>
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Hutang Bank (Jangka Pendek)</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"hutang_bank_jangka_pendek"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .hutang_bank_jangka_pendek || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "hutang_bank_jangka_pendek",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Total Kewajiban</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_kewajiban"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.total_kewajiban ||
                                        "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Hutang usaha</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"hutang_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.hutang_usaha || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("hutang_usaha", value)
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label> Modal Disetor</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"modal_disetor"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.modal_disetor ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "modal_disetor",
                                            value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>
                                    Hitung Lain-lain & Biaya masih harus di
                                    bayar
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={
                                        "hitung_lain_lain_dan_biaya_masih_harus_di_bayar"
                                    }
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .hitung_lain_lain_dan_biaya_masih_harus_di_bayar ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "hitung_lain_lain_dan_biaya_masih_harus_di_bayar",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Laba Ditahan</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"laba_ditahan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.laba_ditahan || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("laba_ditahan", value)
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Hutang Pajak</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"hutang_pajak"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.hutang_pajak || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("hutang_pajak", value)
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Saldo Laba (rugi)</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"saldo_laba_rugi"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.saldo_laba_rugi ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "saldo_laba_rugi",
                                            value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Total Kewajiban Jangka Pendek</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_kewajiban_jangka_pendek"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .total_kewajiban_jangka_pendek ||
                                        "0"
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Hak Pemegang Saham Minoritas</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"hak_pemegang_saham_minoritas"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .hak_pemegang_saham_minoritas || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "hak_pemegang_saham_minoritas",
                                            value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Cadangan Manfaat Karyawan</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"cadangan_manfaat_karyawan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .cadangan_manfaat_karyawan || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "cadangan_manfaat_karyawan",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Modal/Equity</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"modal_equity"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.modal_equity || "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Hutang Bank (Jangka Panjang)</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"hutang_bank_jangka_panjang"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .hutang_bank_jangka_panjang || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "hutang_bank_jangka_panjang",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Total Kewajiban Modal</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_kewajiban_modal"}
                                    badge="Rp"
                                    readOnly
                                    badgePosition="front"
                                    value={
                                        formState.kalkulator
                                            .total_kewajiban_modal || "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Total Kewajiban Jangka Panjang</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_kewajiban_jangka_panjang"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .total_kewajiban_jangka_panjang ||
                                        "0"
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Check Balance</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"check_balance"}
                                    badge="x"
                                    readOnly
                                    badgePosition="back"
                                    value={
                                        formState.kalkulator.check_balance || ""
                                    }
                                />
                            </div>
                        </div>

                        {/* Laporan Laba & Rugi */}
                        <div className="d-flex justify-content-between py-4">
                            <h5>Laporan Laba Rugi</h5>
                        </div>
                        <div
                            className="row p-2"
                            style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <strong>Nominal</strong>
                                </label>
                            </div>
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <strong>Nominal</strong>
                                </label>
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Interest Income</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"interest_income"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.interest_income ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "interest_income",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Others Income</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"others_income"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.others_income ||
                                        "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Other Income From Operating</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"other_income_from_operating"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .other_income_from_operating || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "other_income_from_operating",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Other Expenses</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"other_expenses"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.other_expenses ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "other_expenses",
                                            value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Total Operating Income</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_operating_income"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .total_operating_income || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "total_operating_income",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Non-Operating Income (Expenses)</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"non_operating_income"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .non_operating_income || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "non_operating_income",
                                            value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Interest Expenses</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"interest_expenses"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .interest_expenses || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "interest_expenses",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>EBT</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"ebt"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={formState.kalkulator.ebt || "0"}
                                    onChange={(value) =>
                                        handleInputChange("ebt", value)
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Operating Expenses</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"operating_expenes"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .operating_expenes || "0"
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Provision for income taxes</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"provision_for_income_taxes"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .provision_for_income_taxes || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "provision_for_income_taxes",
                                            value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Other Operating Expenses</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"other_operating_expenses"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .other_operating_expenses || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "other_operating_expenses",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Laba Kepimilikan Minoritas</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"laba_kepimilikan_minoritas"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .laba_kepimilikan_minoritas || "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Total Operating Expenses</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"total_operating_expenses"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .total_operating_expenses || "0"
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>NET Income / Profit</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"net_income_profit"}
                                    badge="Rp"
                                    readOnly
                                    badgePosition="front"
                                    value={
                                        formState.kalkulator
                                            .net_income_profit || "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Net Operating Income</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"net_operating_income"}
                                    badge={"Rp"}
                                    readOnly
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .net_operating_income || "0"
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>Retained Earning and Year</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"retained_earning_and_year"}
                                    badge="Rp"
                                    readOnly
                                    badgePosition="front"
                                    value={
                                        formState.kalkulator
                                            .retained_earning_and_year || "0"
                                    }
                                />
                            </div>
                        </div>
                    </div>

                    <div className="tab-pane" id="tab_default_2">
                        <div
                            className="row p-2"
                            style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <strong>Nominal</strong>
                                </label>
                            </div>
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <strong>Nominal</strong>
                                </label>
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Penyusutan dan amortisasi</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"penyusutan_dan_amortisasi"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .penyusutan_dan_amortisasi || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "penyusutan_dan_amortisasi",
                                            value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>DEBT TO EBITDA</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"debt_to_ebitda"}
                                    readOnly
                                    value={
                                        formState.kalkulator.debt_to_ebitda ||
                                        "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>
                                    EBITDA (GI + Depreciation / amortization)
                                </label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"ebitda_gi"}
                                    value={
                                        formState.kalkulator.ebitda_gi || "0"
                                    }
                                    readOnly
                                />
                            </div>
                            <div className="col-2">
                                <label>EBITDA Margin</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"ebitda_margin"}
                                    readOnly
                                    value={
                                        formState.kalkulator.ebitda_margin ||
                                        "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Rasio</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    type="text"
                                    name={"rasio"}
                                    value={formState.kalkulator.rasio || "0"}
                                    readOnly
                                />
                            </div>
                            <div className="col-2">
                                <label>Gross Margin</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"gross_margin"}
                                    readOnly
                                    value={
                                        formState.kalkulator.gross_margin || "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>EBITDA to Interest Coverage Ratio</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"ebitda_to_interest_coverage_ratio"}
                                    value={
                                        formState.kalkulator
                                            .ebitda_to_interest_coverage_ratio ||
                                        "0"
                                    }
                                    readOnly
                                />
                            </div>
                            <div className="col-2">
                                <label>Operating Margin</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"operating_margin"}
                                    readOnly
                                    value={
                                        formState.kalkulator.operating_margin ||
                                        "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>DSCR</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"dscr"}
                                    value={formState.kalkulator.dscr || "0"}
                                    readOnly
                                />
                            </div>
                            <div className="col-2">
                                <label>Net Margin</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"net_margin"}
                                    readOnly
                                    value={
                                        formState.kalkulator.net_margin || "0"
                                    }
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>Current Ratio</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"current_ratio"}
                                    value={
                                        formState.kalkulator.current_ratio ||
                                        "0"
                                    }
                                    readOnly
                                />
                            </div>
                            <div className="col-2">
                                <label>ROE</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"roe"}
                                    readOnly
                                    value={formState.kalkulator.roe || "0"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline">
                            <div className="col-2">
                                <label>
                                    Debt To Equality Ratio (Gearing factor)
                                </label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"debt_to_equality_ratio"}
                                    value={
                                        formState.kalkulator
                                            .debt_to_equality_ratio || "0"
                                    }
                                    readOnly
                                />
                            </div>
                            <div className="col-2">
                                <label>ROA</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"roa"}
                                    readOnly
                                    value={formState.kalkulator.roa || "0"}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default FormKalkulator;
