import React, { useEffect } from "react";
import InputDecimalNumberBadge from "../InputDecimalNumberBadgeNoBorder";
import "../../../../../../css/tab-pane.css";
import InputForm from "../InputForms";
import {
    totalAktivaLancar,
    totalAktivaTetap,
    totalKewajibanJangkaPendek,
    totalKewajibanJangkaPanjang,
    totalModalEquity,
    totalOperatingIncome,
    totalOperatingExpenses,
    resetTotals,
} from "../Kalkulator/Utils/Formula";
import { stringToFloat } from "@/Utils/utilsPumk";
import { roundToDecimal } from "@/Utils/utils";

const FormKalkulator = ({
    formState,
    setFormState,
    mode = "create",
    status = "draft",
    activeTab,
    setActiveTab,
}) => {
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
        "hutang_lain_lain_dan_biaya_masih_harus_di_bayar",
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

    const totalOperatingIncomeList = [
        "interest_income",
        "other_income_from_operating",
    ];

    const totalOperatingExpensesList = [
        "interest_expenses",
        "operating_expenses",
        "other_operating_expenses",
    ];

    const totalNonOperatingIncomeExpensesList = [
        "other_expenses",
        "others_income",
    ];

    const currentYear = new Date().getFullYear();

    const handleInputChange = (name, value) => {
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

            newKalkulator.check_balance =
                (newKalkulator.total_aktiva || 0) -
                    (newKalkulator.total_kewajiban_modal || 0) <
                1
                    ? "OK"
                    : "";

            // Calculate Total Operating Income
            if (totalOperatingIncomeList.includes(name) && value !== "NaN") {
                const totalOperatingIncomeSum = totalOperatingIncome(
                    name,
                    value === "" ? "0" : value,
                );

                newKalkulator.total_operating_income = totalOperatingIncomeSum;
            }

            // Calculate Total Operating Expenses
            if (totalOperatingExpensesList.includes(name) && value !== "NaN") {
                const totalOperatingExpensesSum = totalOperatingExpenses(
                    name,
                    value === "" ? "0" : value,
                );
                newKalkulator.total_operating_expenses =
                    totalOperatingExpensesSum;
            }

            newKalkulator.net_operating_income =
                (newKalkulator.total_operating_income || 0) -
                (newKalkulator.total_operating_expenses || 0);

            // Calculate Non-operating Income
            if (
                totalNonOperatingIncomeExpensesList.includes(name) &&
                value !== "NaN"
            ) {
                newKalkulator.non_operating_income =
                    stringToFloat(newKalkulator.others_income || "0") -
                    stringToFloat(newKalkulator.other_expenses || "0");
            }

            // Calculate Ebt
            newKalkulator.ebt =
                (newKalkulator.non_operating_income || 0) +
                (newKalkulator.net_operating_income || 0);

            // Calculate Net Income Profit
            newKalkulator.net_income_profit =
                (newKalkulator.ebt || 0) -
                stringToFloat(newKalkulator.provision_for_income_taxes || "0") +
                stringToFloat(newKalkulator.laba_kepemilikan_minoritas || "0");

            // Calculated Retained Earning Year
            newKalkulator.retained_earning_year =
                (newKalkulator.net_income_profit || "0") +
                stringToFloat(newKalkulator.plus_retained_earning || "0") -
                stringToFloat(newKalkulator.less_deviden || "0");

            // Table Output
            newKalkulator.ebitda_gi =
                (newKalkulator.total_operating_income || 0) -
                stringToFloat(newKalkulator.interest_expenses || "0") +
                stringToFloat(newKalkulator.penyusutan_dan_amortisasi || "0");

            newKalkulator.ebitda_to_interest_coverage_ratio =
                (newKalkulator.ebitda_gi || 1) /
                stringToFloat(newKalkulator.interest_expenses || "1");

            newKalkulator.ebitda_to_interest_coverage_ratio_show = `${roundToDecimal(
                newKalkulator.ebitda_to_interest_coverage_ratio,
                1,
            )} %`;

            newKalkulator.dscr =
                newKalkulator.ebitda_to_interest_coverage_ratio || 0;

            newKalkulator.dscr_show = `${roundToDecimal(
                newKalkulator.dscr,
                1,
            )} %`;

            newKalkulator.current_ratio =
                (newKalkulator.total_aktiva_lancar || 1) /
                (newKalkulator.total_kewajiban_jangka_pendek || 1);

            newKalkulator.current_ratio_show = `${roundToDecimal(
                newKalkulator.current_ratio,
                1,
            )} %`;

            newKalkulator.debt_to_equality_ratio =
                (newKalkulator.total_kewajiban || 1) /
                (newKalkulator.modal_equity || 1);

            newKalkulator.debt_to_equality_ratio_show = `${roundToDecimal(
                newKalkulator.debt_to_equality_ratio,
                1,
            )} %`;

            newKalkulator.debt_to_ebitda =
                (stringToFloat(newKalkulator.hutang_bank_jangka_pendek || "0") +
                    stringToFloat(
                        newKalkulator.hutang_lain_lain_dan_biaya_masih_harus_di_bayar ||
                            "0",
                    )) /
                (newKalkulator.ebitda_gi || 1);

            newKalkulator.debt_to_ebitda_show = `${roundToDecimal(
                newKalkulator.debt_to_ebitda,
                1,
            )} %`;

            newKalkulator.ebitda_margin =
                (newKalkulator.ebitda_gi || 1) /
                stringToFloat(newKalkulator.operating_expenses || "1");

            newKalkulator.ebitda_margin_show = `${roundToDecimal(
                newKalkulator.ebitda_margin,
                1,
            )} %`;

            newKalkulator.gross_margin =
                stringToFloat(newKalkulator.interest_expenses || "1") /
                (newKalkulator.total_operating_income || 1);

            newKalkulator.gross_margin_show = `${roundToDecimal(
                newKalkulator.gross_margin * 100,
                1,
            )} %`;

            newKalkulator.operating_margin =
                (newKalkulator.net_operating_income || 1) /
                (newKalkulator.total_operating_income || 1);

            newKalkulator.operating_margin_show = `${roundToDecimal(
                newKalkulator.operating_margin * 100,
                1,
            )} %`;

            newKalkulator.net_margin =
                (newKalkulator.net_income_profit || 1) /
                (newKalkulator.total_operating_income || 1);

            newKalkulator.net_margin_show = `${roundToDecimal(
                newKalkulator.net_margin * 100,
                1,
            )} %`;

            newKalkulator.roe =
                (newKalkulator.net_income_profit || 1) /
                (newKalkulator.modal_equity || 1);

            newKalkulator.roe_show = `${roundToDecimal(
                newKalkulator.roe * 100,
                1,
            )} %`;

            newKalkulator.roa =
                (newKalkulator.net_income_profit || 1) /
                (newKalkulator.total_aktiva || 1);

            newKalkulator.roa_show = `${roundToDecimal(
                newKalkulator.roa * 100,
                1,
            )} %`;

            return {
                ...prevState,
                kalkulator: newKalkulator,
            };
        });
    };

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    // Reset if any value still attached on the formulas public variable
    useEffect(() => {
        resetTotals();
    }, []);

    // If the mode is edit then update, the public variables inside a function "../Kalkulator/Utils/Formula"
    if (mode == "edit") {
        let value = "";

        for (const key in formState.kalkulator) {
            value = formState.kalkulator[key];

            // Calculate total Aktiva Lancar
            if (totalAktivaLancarList.includes(key)) {
                totalAktivaLancar(key, value, "edit");
            }

            // Calculate total Aktiva Lancar
            if (totalAktivaTetapList.includes(key)) {
                totalAktivaTetap(key, value, "edit");
            }

            // Calculate total Kewajiban Jangka Pendek
            if (totalKewajibanJangkaPendekList.includes(key)) {
                totalKewajibanJangkaPendek(key, value, "edit");
            }

            // Calculate total Kewajiban Jangka Panjang
            if (totalKewajibanJangkaPanjangList.includes(key)) {
                totalKewajibanJangkaPanjang(key, value, "edit");
            }

            // Calculate Total Modal / Equity
            if (totalModalEquityList.includes(key)) {
                totalModalEquity(key, value, "edit");
            }

            // Calculate Total Operating Income
            if (totalOperatingIncomeList.includes(key)) {
                totalOperatingIncome(key, value, "edit");
            }

            // Calculate Total Operating Expenses
            if (totalOperatingExpensesList.includes(key)) {
                totalOperatingExpenses(key, value, "edit");
            }
        }
    }

    return (
        <>
            <div className="tabbable-line mt-4">
                <ul className="nav nav-tabs ">
                    <li
                        onClick={() => handleTabClick("kalkulator_ekonomi")}
                        className={
                            activeTab === "kalkulator_ekonomi" ? "active" : ""
                        }
                    >
                        <a
                            className="fs-8"
                            href="#tab_default_1"
                            data-toggle="tab"
                        >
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
                        <a
                            className="fs-8"
                            href="#tab_default_2"
                            data-toggle="tab"
                        >
                            {activeTab === "tabel_output" ? (
                                <b>Tabel Output</b>
                            ) : (
                                "Tabel Output"
                            )}
                        </a>
                    </li>
                </ul>
                <div className="tab-content">
                    <div
                        className={`tab-pane ${
                            activeTab == "kalkulator_ekonomi" ? "active" : ""
                        }`}
                        id="tab_default_1"
                    >
                        {/* AKTIVA */}
                        <div className="d-flex justify-content-between py-4">
                            <div className="fs-7 fw-bold">Aktiva</div>
                        </div>
                        <div
                            className="row p-2 underline fs-8 m-0 align-items-center"
                            // style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <span className="fs-8 text-secondary">
                                        Nominal
                                    </span>
                                </label>
                            </div>
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <span className="fs-8 text-secondary">
                                        Nominal
                                    </span>
                                </label>
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Kas, Bank Dan Deposito</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Penyertaan</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"penyertaan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.penyertaan || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("penyertaan", value)
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Penanaman Netto Guna Usaha</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label> Aktiva Tetap (Netbook Value)</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Piutang Usaha</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Aktiva Lain-lain</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Piutang Lain-Lain</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Piutang Kredit JK Panjang</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Uang Muka</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"uang_muka"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.uang_muka || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("uang_muka", value)
                                    }
                                    className={"text-right"}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Aktiva Pajak Tangguhan</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Aktiva Lancar Lainnya</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="col-12 px-0 py-3 text-center">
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
                        {/* Kewajiban & Modal */}
                        <div className="py-4">
                            <div className="fs-7 fw-bold">
                                Kewajiban & Modal
                            </div>
                        </div>
                        <div
                            className="row p-2 underline fs-8 m-0 align-items-center"
                            // style={{ background: "#d1d1d3" }}
                        >
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <span className="fs-8 text-secondary">
                                        Nominal
                                    </span>
                                </label>
                            </div>
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <span className="fs-8 text-secondary">
                                        Nominal
                                    </span>
                                </label>
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Hutang Bank (Jangka Pendek)</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Hutang usaha</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"hutang_usaha"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.hutang_usaha || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("hutang_usaha", value)
                                    }
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label> Modal Disetor</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>
                                    Hutang Lain-lain & Biaya masih harus di
                                    bayar
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={
                                        "hutang_lain_lain_dan_biaya_masih_harus_di_bayar"
                                    }
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .hutang_lain_lain_dan_biaya_masih_harus_di_bayar ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "hutang_lain_lain_dan_biaya_masih_harus_di_bayar",
                                            value,
                                        )
                                    }
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Laba Ditahan</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"laba_ditahan"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.laba_ditahan || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("laba_ditahan", value)
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Hutang Pajak</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"hutang_pajak"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.hutang_pajak || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("hutang_pajak", value)
                                    }
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Saldo Laba (rugi)</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Hak Pemegang Saham Minoritas</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Cadangan Manfaat Karyawan</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Hutang Bank (Jangka Panjang)</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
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
                                    className={"text-right"}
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
                                <InputForm
                                    name={"check_balance"}
                                    placeholder="OK/NOK"
                                    readOnly
                                    value={
                                        formState.kalkulator.check_balance || ""
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="col-12 px-0 py-3 text-center">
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
                        {/* Laporan Laba & Rugi */}
                        <div className="py-4">
                            <div className="fs-7 fw-bold">
                                Laporan Laba Rugi
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <span className="fs-8 text-secondary">
                                        Nominal
                                    </span>
                                </label>
                            </div>
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <span className="fs-8 text-secondary">
                                        Nominal
                                    </span>
                                </label>
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Interest Income</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Others Income</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"others_income"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.others_income ||
                                        "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "others_income",
                                            value,
                                        )
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Other Income From Operating</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Other Expenses</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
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
                                    className={"text-right"}
                                    readOnly
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Non-Operating Income (Expenses)</b>
                                    </strong>
                                </label>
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
                                    className={"text-right"}
                                    readOnly
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Interest Expenses</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>EBT</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    name={"ebt"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={formState.kalkulator.ebt || "0"}
                                    readOnly
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Operating Expenses</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"operating_expenses"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .operating_expenses || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "operating_expenses",
                                            value,
                                        )
                                    }
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Provision for income taxes</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Other Operating Expenses</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>Laba Kepemilikan Minoritas</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"laba_kepemilikan_minoritas"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .laba_kepemilikan_minoritas || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "laba_kepemilikan_minoritas",
                                            value,
                                        )
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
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
                                    className={"text-right"}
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
                                    readOnly
                                    name={"net_income_profit"}
                                    badge="Rp"
                                    badgePosition="front"
                                    value={
                                        formState.kalkulator
                                            .net_income_profit || "0"
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Net Operating Income</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    readOnly
                                    name={"net_operating_income"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator
                                            .net_operating_income || "0"
                                    }
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    Plus : Retained Earning Beginning Year
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"plus_retained_earning"}
                                    badge="Rp"
                                    badgePosition="front"
                                    value={
                                        formState.kalkulator
                                            .plus_retained_earning || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "plus_retained_earning",
                                            value,
                                        )
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Less : Deviden Paid Out</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
                                    name={"less_deviden"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    value={
                                        formState.kalkulator.less_deviden || "0"
                                    }
                                    onChange={(value) =>
                                        handleInputChange("less_deviden", value)
                                    }
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>
                                    <strong>
                                        <b>Retained Earning Year</b>
                                    </strong>
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    readOnly
                                    name={"retained_earning_year"}
                                    badge="Rp"
                                    badgePosition="front"
                                    value={
                                        formState.kalkulator
                                            .retained_earning_year || "0"
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                    </div>

                    <div
                        className={`tab-pane ${
                            activeTab == "tabel_output" ? "active" : ""
                        }`}
                        id="tab_default_2"
                    >
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <span className="fs-8 text-secondary">
                                        Nominal
                                    </span>
                                </label>
                            </div>
                            <div className="col-2"></div>
                            <div className="col-4 text-center">
                                <label>
                                    <span className="fs-8 text-secondary">
                                        Nominal
                                    </span>
                                </label>
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Penyusutan dan amortisasi</label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    // readOnly={status == "draft" ? false : true}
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
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>DEBT TO EBITDA</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"debt_to_ebitda"}
                                    readOnly
                                    value={
                                        formState.kalkulator
                                            .debt_to_ebitda_show || "0"
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>
                                    EBITDA (GI + Depreciation / amortization)
                                </label>
                            </div>
                            <div className="col-4">
                                <InputDecimalNumberBadge
                                    readOnly
                                    name={"ebitda_gi"}
                                    badge="Rp"
                                    badgePosition="front"
                                    value={
                                        formState.kalkulator.ebitda_gi || "0"
                                    }
                                    className={"text-right"}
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
                                        formState.kalkulator
                                            .ebitda_margin_show || "0"
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Rasio</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    type="text"
                                    name={"rasio"}
                                    value={formState.kalkulator.rasio || "0"}
                                    readOnly
                                    className={"text-right"}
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
                                        formState.kalkulator
                                            .gross_margin_show || "0"
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>EBITDA to Interest Coverage Ratio</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"ebitda_to_interest_coverage_ratio"}
                                    value={
                                        formState.kalkulator
                                            .ebitda_to_interest_coverage_ratio_show ||
                                        "0"
                                    }
                                    readOnly
                                    className={"text-right"}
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
                                        formState.kalkulator
                                            .operating_margin_show || "0"
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>DSCR</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"dscr"}
                                    value={
                                        formState.kalkulator.dscr_show || "0"
                                    }
                                    readOnly
                                    className={"text-right"}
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
                                        formState.kalkulator.net_margin_show ||
                                        "0"
                                    }
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
                            <div className="col-2">
                                <label>Current Ratio</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"current_ratio"}
                                    value={
                                        formState.kalkulator
                                            .current_ratio_show || "0"
                                    }
                                    readOnly
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>ROE</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"roe"}
                                    readOnly
                                    value={formState.kalkulator.roe_show || "0"}
                                    className={"text-right"}
                                />
                            </div>
                        </div>
                        <div className="row p-2 underline fs-8 m-0 align-items-center">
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
                                            .debt_to_equality_ratio_show || "0"
                                    }
                                    readOnly
                                    className={"text-right"}
                                />
                            </div>
                            <div className="col-2">
                                <label>ROA</label>
                            </div>
                            <div className="col-4">
                                <InputForm
                                    name={"roa"}
                                    readOnly
                                    value={formState.kalkulator.roa_show || "0"}
                                    className={"text-right"}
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
