import React, { useEffect, useState } from "react";
import InputDecimalNumberBadge from "../InputDecimalNumberBadgeNoBorder";
import "../../../../../../css/tab-pane.css";
import { YearList } from "@/Enums/YearList";
import SelectBox from "../../Inputs/SelectBox";
import Axios from "axios";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import InputForm from "../InputForms";
import Swal from "sweetalert2";

// interface FormProps {
//     selectedInstitution: string | number;
//     setSelectedStartYear?: (year) => {};
//     setSelectedEndYear?: (year) => {};
// }

const FormSimulasi = ({
    selectedInstitution,
    setSelectedStartYear,
    setSelectedEndYear,
    setErrorMessage,
}) => {
    const [activeTab, setActiveTab] = useState("kalkulator_ekonomi");
    const [selectedYear, setSelectedYear] = useState<string>("");
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);
    const [yearFilterList, setYearFilterList] = useState<[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const yearFilterListResponse = await Axios.get(
                    `${EndPointRoutePumk.KalkulatorGetYearFilter}`,
                    {
                        params: {
                            institution: selectedInstitution,
                        },
                    },
                );

                setYearFilterList(yearFilterListResponse.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, [selectedInstitution]);

    const ikhtisarLabels = [
        { label: "Pertumbuhan Laba Usaha", value: "pertumbuhan_laba_usaha" },
        { label: "Pertumbuhan Laba Bersih", value: "pertumbuhan_laba_bersih" },
        { label: "Current Ratio", value: "current_ratio" },
        {
            label: "Debt to Equity Ratio (Gearing Factors)",
            value: "debt_to_equity_ratio_gearing_factors",
        },
        { label: "Pertumbuhan Assets (%)", value: "pertumbuhan_assets" },
        { label: "Pertumbuhan Equity", value: "pertumbuhan_equity" },
        {
            label: "Porsi Pembiayaan Anjak Piutang (%)",
            value: "porsi_pembiayaan_anjak_piutang",
        },
        { label: "Porsi Piutang Usaha (%)", value: "porsi_piutang_usaha" },
        { label: "Total Lending Out", value: "total_lending_out" },
        { label: "Pertumbuhan Lending Out", value: "pertumbuhan_lending_out" },
        { label: "ROE", value: "roe_ikhtisar" },
        { label: "ROA", value: "roa_ikhtisar" },
    ];
    const aktivaLabels = [
        { label: "Kas, Bank, dan Deposito", value: "kas_bank_dan_deposito" },
        {
            label: "Penanaman Netto Guna Usaha",
            value: "penanaman_netto_guna_usaha",
        },
        { label: "Piutang Usaha", value: "piutang_usaha" },
        { label: "Piutang Lain-lain", value: "piutang_lain_lain" },
        { label: "Uang Muka", value: "uang_muka" },
        { label: "Aktiva Pajak Tangguhan", value: "aktiva_pajak_tangguhan" },
        { label: "Aktiva Lancar Lainnya", value: "aktiva_lancar_lainnya" },
        { label: "Total Aktiva Lancar", value: "total_aktiva_lancar" },
        {
            label: "Aktiva Tetap (net book value)",
            value: "total_aktiva_tetap_netbook_value",
        },
        { label: "Aktiva Lain-lain", value: "aktiva_lain_lain" },
        {
            label: "Piutang Kredit Jk Panjang",
            value: "piutang_kredit_jangka_panjang",
        },
        { label: "Penyertaan", value: "penyertaan" },
        { label: "Total Aktiva Tetap", value: "total_aktiva_tetap" },
        { label: "Total Aktiva", value: "total_aktiva" },
    ];
    const kewajibanModalLabels = [
        {
            label: "Hutang Bank (Jangka Pendek)",
            value: "hutang_bank_jangka_pendek",
        },
        { label: "Hutang Usaha", value: "hutang_usaha" },
        {
            label: "Hutang Lain-lain & biaya masih harus dibayar",
            value: "hutang_lain_lain_dan_biaya_masih_harus_di_bayar",
        },
        { label: "Hutang Pajak", value: "hutang_pajak" },
        { label: "Uang Muka", value: "uang_muka" },
        {
            label: "Total Kewajiban Jangka Pendek",
            value: "total_kewajiban_jangka_pendek",
        },
        {
            label: "Cadangan Manfaat Karyawan",
            value: "cadangan_manfaat_karyawan",
        },
        {
            label: "Hutang Bank (Jangka Panjang)",
            value: "hutang_bank_jangka_panjang",
        },
        {
            label: "Total Kewajiban Jangka Panjang",
            value: "total_kewajiban_jangka_panjang",
        },
        { label: "Total Kewajiban", value: "total_kewajiban" },
        { label: "Modal Disetor", value: "modal_disetor" },
        { label: "Laba Ditahan", value: "laba_ditahan" },
        { label: "Saldo Laba (Rugi)", value: "saldo_laba_rugi" },
        {
            label: "Hak Pemegang Saham Minoritas",
            value: "hak_pemegang_saham_minoritas",
        },
        { label: "Modal/Equity", value: "modal_equity" },
        { label: "Total Kewajiban Modal", value: "total_kewajiban_modal" },
    ];
    const laporanLabaRugiLabels = [
        { label: "Interest Income", value: "interest_income" },
        {
            label: "Other Income from Operating",
            value: "other_income_from_operating",
        },
        { label: "Total Operating Income", value: "total_operating_income" },
        { label: "Interest Expenses", value: "interest_expenses" },
        { label: "Operating Expenses", value: "operating_expenses" },
        {
            label: "Other Operating Expenses",
            value: "other_operating_expenses",
        },
        {
            label: "Total Operating Expenses",
            value: "total_operating_expenses",
        },
        { label: "Net Operating Income", value: "net_operating_income" },
        { label: "Other Incomes", value: "others_income" },
        { label: "Other Expenses", value: "other_expenses" },
        {
            label: "Non-operating Income Expenses",
            value: "non_operating_income",
        },
        { label: "EBT", value: "ebt" },
        {
            label: "Provision for income taxes",
            value: "provision_for_income_taxes",
        },
        {
            label: "Laba Kepemilikan Minoritas",
            value: "laba_kepemilikan_minoritas",
        },
        { label: "NET Income/Profit", value: "net_income_profit" },
        { label: "Retained Earning and Year", value: "retained_earning_year" },
    ];

    const outputLabels = [
        {
            label: "Penyusutan dan Amortisasi",
            value: "penyusutan_dan_amortisasi",
        },
        {
            label: "Ebitda (GI + Depreciation / amortization)",
            value: "ebitda_gi_depreciation_amortization",
        },
        { label: "Rasio", value: "rasio_output" },
        {
            label: "EBITDA to Interest Coverage Ratio",
            value: "ebitda_to_interest_coverage_ratio",
        },
        { label: "DSCR", value: "dscr" },
        { label: "Current Ratio", value: "current_ratio_output" },
        {
            label: "Debt to Equity Ratio (Gearing Factor)",
            value: "debt_to_equity_ratio_gearing_factor",
        },
        { label: "Debt to EBITDA", value: "debt_to_ebitda" },
        { label: "EBITDA Margin", value: "ebitda_margin" },
        { label: "Gross Margin", value: "gross_margin" },
        { label: "Operating Margin", value: "operating_margin" },
        { label: "Net Margin", value: "net_margin" },
        { label: "ROE", value: "roe_output" },
        { label: "ROA", value: "roa_output" },
    ];

    // const [columns, setColumns] = useState([1, 2]);
    const [columns, setColumns] = useState<
        { colIndex: number; year: string | null; data: {} }[]
    >([
        { colIndex: 0, year: null, data: {} },
        { colIndex: 1, year: null, data: {} },
    ]);

    const TypeList = [
        { value: "audit", label: "Audit" },
        { value: "un-audit", label: "Un-Audit" },
    ];

    const [selectedType, setSelectedType] = useState<string | number>("Audit");

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    // Handle year change
    const handleYearChange = async (year: string, colIndex: number) => {
        setSelectedYear(year);
        // Check if the institution is selected
        if (!selectedInstitution) {
            setErrorMessage("Belum memilih lembaga penyalur");
            return; // Exit the function if no institution is selected
        }
        try {
            const currentYear = year;
            const previousYear = colIndex > 0 ? columns[colIndex - 1].year : 0;
            console.log(currentYear, previousYear);

            const response = await Axios.get(
                `${EndPointRoutePumk.KalkulatorGetSimulasiData}`,
                {
                    params: {
                        institution: selectedInstitution,
                        currentColIndex: colIndex,
                        currentYear: currentYear,
                        previousYear: previousYear,
                    },
                },
            );

            const kalkulatorData = response.data;

            if (!kalkulatorData.current_data) {
                Swal.fire({
                    title: "Data tahun " + currentYear + " tidak ditemukan!",
                    icon: "warning",
                });
            }

            const fetchedRows = {
                // Ikhtisar Table
                pertumbuhan_laba_usaha: kalkulatorData.pertumbuhan_laba_usaha,
                pertumbuhan_laba_bersih: kalkulatorData.pertumbuhan_laba_bersih,
                current_ratio: kalkulatorData.current_ratio,
                debt_to_equity_ratio_gearing_factors:
                    kalkulatorData.debt_to_equity_ratio_gearing_factors,
                pertumbuhan_assets: kalkulatorData.pertumbuhan_assets,
                pertumbuhan_equity: kalkulatorData.pertumbuhan_equity,
                porsi_pembiayaan_anjak_piutang:
                    kalkulatorData.porsi_pembiayaan_anjak_piutang,
                porsi_piutang_usaha: kalkulatorData.porsi_piutang_usaha,
                total_lending_out: kalkulatorData.total_lending_out,
                pertumbuhan_lending_out: kalkulatorData.pertumbuhan_lending_out,
                roe_ikhtisar: kalkulatorData.roe_ikhtisar,
                roa_ikhtisar: kalkulatorData.roa_ikhtisar,

                // Aktiva Table
                kas_bank_dan_deposito:
                    kalkulatorData.kas_bank_dan_deposito || 0,
                penanaman_netto_guna_usaha:
                    kalkulatorData.penanaman_netto_guna_usaha || 0,
                piutang_usaha: kalkulatorData.piutang_usaha || 0,
                piutang_lain_lain: kalkulatorData.piutang_lain_lain || 0,
                uang_muka: kalkulatorData.uang_muka || 0,
                aktiva_pajak_tangguhan:
                    kalkulatorData.aktiva_pajak_tangguhan || 0,
                aktiva_lancar_lainnya:
                    kalkulatorData.aktiva_lancar_lainnya || 0,
                total_aktiva_lancar: kalkulatorData.total_aktiva_lancar || 0,
                total_aktiva_tetap_netbook_value:
                    kalkulatorData.total_aktiva_tetap_netbook_value || 0,
                aktiva_lain_lain: kalkulatorData.aktiva_lain_lain || 0,
                piutang_kredit_jangka_panjang:
                    kalkulatorData.piutang_kredit_jangka_panjang || 0,
                penyertaan: kalkulatorData.penyertaan || 0,
                total_aktiva_tetap: kalkulatorData.total_aktiva_tetap || 0,
                total_aktiva: kalkulatorData.total_aktiva || 0,

                // Kewajiban & Modal Table
                hutang_bank_jangka_pendek:
                    kalkulatorData.hutang_bank_jangka_pendek || 0,
                hutang_usaha: kalkulatorData.hutang_usaha || 0,
                hutang_lain_lain_dan_biaya_masih_harus_di_bayar:
                    kalkulatorData.hutang_lain_lain_dan_biaya_masih_harus_di_bayar ||
                    0,
                total_kewajiban_jangka_pendek:
                    kalkulatorData.total_kewajiban_jangka_pendek || 0,
                cadangan_manfaat_karyawan:
                    kalkulatorData.cadangan_manfaat_karyawan || 0,
                hutang_bank_jangka_panjang:
                    kalkulatorData.hutang_bank_jangka_panjang || 0,
                total_kewajiban_jangka_panjang:
                    kalkulatorData.total_kewajiban_jangka_panjang || 0,
                total_kewajiban: kalkulatorData.total_kewajiban || 0,
                modal_disetor: kalkulatorData.modal_disetor || 0,
                laba_ditahan: kalkulatorData.laba_ditahan || 0,
                saldo_laba_rugi: kalkulatorData.saldo_laba_rugi || 0,
                modal_equity: kalkulatorData.modal_equity || 0,
                total_kewajiban_modal:
                    kalkulatorData.total_kewajiban_modal || 0,

                // Laporan Laba Rugi Table
                interest_income: kalkulatorData.interest_income || 0,
                other_income_from_operating:
                    kalkulatorData.other_income_from_operating || 0,
                total_operating_income:
                    kalkulatorData.total_operating_income || 0,
                interest_expenses: kalkulatorData.interest_expenses || 0,
                operating_expenses: kalkulatorData.operating_expenses || 0,
                other_operating_expenses:
                    kalkulatorData.other_operating_expenses || 0,
                total_operating_expenses:
                    kalkulatorData.total_operating_expenses || 0,
                net_operating_income: kalkulatorData.net_operating_income || 0,
                others_income: kalkulatorData.others_income || 0,
                other_expenses: kalkulatorData.other_expenses || 0,
                non_operating_income: kalkulatorData.non_operating_income || 0,
                ebt: kalkulatorData.ebt || 0,
                provision_for_income_taxes:
                    kalkulatorData.provision_for_income_taxes || 0,
                laba_kepemilikan_minoritas:
                    kalkulatorData.laba_kepemilikan_minoritas || 0,
                net_income_profit: kalkulatorData.net_income_profit || 0,
                retained_earning_year:
                    kalkulatorData.retained_earning_year || 0,

                // Output Table
                penyusutan_dan_amortisasi:
                    kalkulatorData.penyusutan_dan_amortisasi || 0,
                ebitda_gi_depreciation_amortization:
                    kalkulatorData.ebitda_gi || 0,
                rasio_output: year || 0,
                ebitda_to_interest_coverage_ratio:
                    kalkulatorData.ebitda_to_interest_coverage_ratio
                        ? kalkulatorData.ebitda_to_interest_coverage_ratio.toFixed(
                              1,
                          )
                        : 0,
                dscr: kalkulatorData.dscr ? kalkulatorData.dscr.toFixed(1) : 0,
                current_ratio_output: kalkulatorData.current_ratio
                    ? kalkulatorData.current_ratio.toFixed(1)
                    : 0,
                debt_to_equity_ratio_gearing_factor:
                    kalkulatorData.debt_to_equality_ratio
                        ? kalkulatorData.debt_to_equality_ratio.toFixed(1)
                        : 0,
                debt_to_ebitda: kalkulatorData.debt_to_ebitda
                    ? kalkulatorData.debt_to_ebitda.toFixed(1)
                    : 0,
                ebitda_margin: kalkulatorData.ebitda_margin
                    ? kalkulatorData.ebitda_margin.toFixed(1)
                    : 0,
                gross_margin: kalkulatorData.gross_margin
                    ? (kalkulatorData.gross_margin * 100).toFixed(1)
                    : 0,
                operating_margin: kalkulatorData.operating_margin
                    ? (kalkulatorData.operating_margin * 100).toFixed(1)
                    : 0,
                net_margin: kalkulatorData.net_margin
                    ? (kalkulatorData.net_margin * 100).toFixed(1)
                    : 0,
                roe_output: kalkulatorData.roe
                    ? (kalkulatorData.roe * 100).toFixed(1)
                    : 0,
                roa_output: kalkulatorData.roa
                    ? (kalkulatorData.roa * 100).toFixed(1)
                    : 0,
            };

            setColumns((prevColumns) => {
                return prevColumns.map((col, index) => {
                    // Perform the mapping
                    if (index === colIndex) {
                        // Log the column being updated
                        return {
                            colIndex: colIndex,
                            year, // Update the year
                            data: fetchedRows, // Map the fetched data
                        };
                    } else {
                        // Log the column that remains unchanged
                        return col;
                    }
                });
            });
            setSelectedStartYear(columns[0]?.year);
            setSelectedEndYear(colIndex == columns.length - 1 ? year : null);
        } catch (error) {
            console.log(error);
            alert("Failed to fetch data for the selected year.");
        }
    };

    // Add a new column
    const addColumn = () => {
        if (columns.length < 3) {
            setColumns((prev) => [
                ...prev,
                {
                    colIndex: prev.length,
                    year: null,
                    data: {},
                },
            ]);
        }
    };

    // Delete a column
    const deleteColumn = (colIndexToDelete) => {
        setColumns(
            (prevColumns) =>
                prevColumns
                    .filter((col) => col.colIndex !== colIndexToDelete)
                    .map((col, index) => ({ ...col, colIndex: index })), // Re-index remaining columns
        );
    };

    //Define array for label output
    const outputLabelRp = [
        "penyusutan_dan_amortisasi",
        "ebitda_gi_depreciation_amortization",
    ];
    const outputLabelX = [
        "ebitda_to_interest_coverage_ratio",
        "dscr",
        "current_ratio",
        "debt_to_equity_ration_gearing_factor",
        "debt_to_ebitda",
        "ebitda_margin",
    ];

    return (
        <div className="tabbable-line mt-4">
            <ul className="nav nav-tabs ">
                <li
                    onClick={() => handleTabClick("kalkulator_ekonomi")}
                    className={
                        activeTab === "kalkulator_ekonomi" ? "active" : ""
                    }
                >
                    <a className="fs-8" href="#tab_default_1" data-toggle="tab">
                        Tabel Kalkulator Ekonomi
                    </a>
                </li>
                <li
                    onClick={() => handleTabClick("tabel_output")}
                    className={activeTab == "tabel_output" ? "active" : ""}
                >
                    <a className="fs-8" href="#tab_default_2" data-toggle="tab">
                        Tabel Output
                    </a>
                </li>
            </ul>
            <div className="tab-content">
                <div className="tab-pane active" id="tab_default_1">
                    <div>
                        <div className="d-flex justify-content-between pt-4">
                            <div className="fs-7 fw-bold">
                                Ikhtisar Keuangan
                            </div>
                            <button
                                type="button"
                                className={`btn mb-3 ${
                                    columns.length >= 3
                                        ? "btn-secondary"
                                        : "btn-outline-primary-pumk"
                                }`}
                                disabled={columns.length >= 3}
                                style={{
                                    margin: "0.3em",
                                    borderRadius: "8px",
                                    fontSize: "14px",
                                    padding: "0.56em",
                                }}
                                onClick={addColumn}
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 18 18"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M9 0.875C7.39303 0.875 5.82214 1.35152 4.486 2.24431C3.14985 3.1371 2.10844 4.40605 1.49348 5.8907C0.87852 7.37535 0.717618 9.00901 1.03112 10.5851C1.34463 12.1612 2.11846 13.6089 3.25476 14.7452C4.39106 15.8815 5.8388 16.6554 7.4149 16.9689C8.99099 17.2824 10.6247 17.1215 12.1093 16.5065C13.594 15.8916 14.8629 14.8502 15.7557 13.514C16.6485 12.1779 17.125 10.607 17.125 9C17.1227 6.84581 16.266 4.78051 14.7427 3.25727C13.2195 1.73403 11.1542 0.877275 9 0.875ZM9 15.875C7.64026 15.875 6.31105 15.4718 5.18046 14.7164C4.04987 13.9609 3.16868 12.8872 2.64833 11.6309C2.12798 10.3747 1.99183 8.99237 2.2571 7.65875C2.52238 6.32513 3.17716 5.10013 4.13864 4.13864C5.10013 3.17716 6.32514 2.52237 7.65876 2.2571C8.99238 1.99183 10.3747 2.12798 11.631 2.64833C12.8872 3.16868 13.9609 4.04987 14.7164 5.18045C15.4718 6.31104 15.875 7.64025 15.875 9C15.8729 10.8227 15.1479 12.5702 13.8591 13.8591C12.5702 15.1479 10.8227 15.8729 9 15.875ZM12.75 9C12.75 9.16576 12.6842 9.32473 12.5669 9.44194C12.4497 9.55915 12.2908 9.625 12.125 9.625H9.625V12.125C9.625 12.2908 9.55916 12.4497 9.44195 12.5669C9.32474 12.6842 9.16576 12.75 9 12.75C8.83424 12.75 8.67527 12.6842 8.55806 12.5669C8.44085 12.4497 8.375 12.2908 8.375 12.125V9.625H5.875C5.70924 9.625 5.55027 9.55915 5.43306 9.44194C5.31585 9.32473 5.25 9.16576 5.25 9C5.25 8.83424 5.31585 8.67527 5.43306 8.55806C5.55027 8.44085 5.70924 8.375 5.875 8.375H8.375V5.875C8.375 5.70924 8.44085 5.55027 8.55806 5.43306C8.67527 5.31585 8.83424 5.25 9 5.25C9.16576 5.25 9.32474 5.31585 9.44195 5.43306C9.55916 5.55027 9.625 5.70924 9.625 5.875V8.375H12.125C12.2908 8.375 12.4497 8.44085 12.5669 8.55806C12.6842 8.67527 12.75 8.83424 12.75 9Z"
                                        fill="#016A4B"
                                    />
                                </svg>{" "}
                                Tambah Data
                            </button>
                        </div>

                        {/* Header Row */}
                        <div className="row p-1 table-secondary mx-0 fs-8">
                            <div className="col-3 font-weight-bold"></div>
                            {columns.map((col, index) => (
                                <div
                                    key={index}
                                    className="col d-flex justify-content-between align-items-center"
                                >
                                    {index == 2 ? (
                                        <SelectBox
                                            addClass="m-1 small"
                                            items={TypeList}
                                            defaultValue={selectedType}
                                            placeholderOptions={"Pilih Tipe"}
                                            onChange={setSelectedType}
                                            disabled={
                                                col.colIndex > 0
                                                    ? !columns[index - 1].year
                                                        ? true
                                                        : false
                                                    : false
                                            }
                                            addStyle={{ cursor: "pointer" }}
                                        />
                                    ) : (
                                        <label className="m-1 small">
                                            <strong>Audit:</strong>
                                        </label>
                                    )}
                                    <SelectBox
                                        addClass="m-1 small"
                                        items={yearFilterList}
                                        defaultValue={col.year || ""}
                                        placeholderOptions={"Pilih Tahun"}
                                        onChange={(year) =>
                                            handleYearChange(
                                                year.toString(),
                                                col.colIndex,
                                            )
                                        }
                                        disabled={
                                            col.colIndex > 0
                                                ? !columns[index - 1].year
                                                    ? true
                                                    : false
                                                : false
                                        }
                                        addStyle={{ cursor: "pointer" }}
                                    />
                                    {index == 2 ? (
                                        <i
                                            className="fa fa-trash-o ml-1"
                                            onClick={() =>
                                                deleteColumn(col.colIndex)
                                            }
                                            style={{
                                                cursor: "pointer",
                                                color: "#E7242A",
                                            }}
                                        ></i>
                                    ) : (
                                        <></>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Data Rows */}
                        {ikhtisarLabels.map((label, rowIndex) => (
                            <div
                                className="row p-2 underline fs-8 m-0 align-items-center"
                                key={rowIndex}
                            >
                                <div className="col-3">
                                    <strong>{label.label}</strong>
                                </div>
                                {columns.map((col, colIndex) => (
                                    <div key={colIndex} className="col">
                                        {label.value == "total_lending_out" ? (
                                            <InputDecimalNumberBadge
                                                name={label.value}
                                                className="text-left"
                                                badge={"Rp"}
                                                badgePosition={"front"}
                                                value={
                                                    col.data &&
                                                    (col.data[label.value] || 0)
                                                }
                                                readOnly={true}
                                            />
                                        ) : (
                                            <InputDecimalNumberBadge
                                                name={label.value}
                                                className="text-right"
                                                badge={"%"}
                                                badgePosition={"back"}
                                                value={
                                                    col.data &&
                                                    (col.data[label.value] || 0)
                                                }
                                                readOnly={true}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}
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
                    <div>
                        <div className="py-4">
                            <div className="fs-7 fw-bold">Aktiva</div>
                        </div>

                        {/* Header Row */}
                        <div className="row p-2 table-secondary mx-0">
                            <div className="col-3"></div>
                            {columns.map((col, index) => (
                                <div
                                    key={index}
                                    className="col font-weight-bold text-center fs-8"
                                >
                                    {col.year || "Audit Tanggal"}
                                </div>
                            ))}
                        </div>

                        {/* Data Rows */}
                        {aktivaLabels.map((label, rowIndex) => (
                            <div
                                className="row p-1 underline fs-8 m-0 align-items-center"
                                key={rowIndex}
                            >
                                <div className="col-3">
                                    <strong>{label.label}</strong>
                                </div>
                                {columns.map((col, colIndex) => (
                                    <div key={colIndex} className="col">
                                        <InputDecimalNumberBadge
                                            name={label.value}
                                            badge={"Rp"}
                                            badgePosition={"front"}
                                            value={
                                                col.data &&
                                                (col.data[label.value] || 0)
                                            }
                                            readOnly={true}
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}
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
                    <div>
                        <div className="py-4">
                            <div className="fs-7 fw-bold">
                                Kewajiban & Modal
                            </div>
                        </div>

                        {/* Header Row */}
                        <div className="row p-2 table-secondary mx-0">
                            <div className="col-3"></div>
                            {columns.map((col, index) => (
                                <div
                                    key={index}
                                    className="col font-weight-bold text-center fs-8"
                                >
                                    {col.year || "Audit Tanggal"}
                                </div>
                            ))}
                        </div>

                        {/* Data Rows */}
                        {kewajibanModalLabels.map((label, rowIndex) => (
                            <div
                                className="row p-1 underline fs-8 m-0 align-items-center"
                                key={rowIndex}
                            >
                                <div className="col-3">
                                    <strong>{label.label}</strong>
                                </div>
                                {columns.map((col, colIndex) => (
                                    <div key={colIndex} className="col">
                                        <InputDecimalNumberBadge
                                            name={label.value}
                                            badge={"Rp"}
                                            badgePosition={"front"}
                                            value={
                                                col.data &&
                                                (col.data[label.value] || 0)
                                            }
                                            readOnly={true}
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}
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
                    <div>
                        <div className="py-4">
                            <div className="fs-7 fw-bold">
                                Laporan Laba Rugi
                            </div>
                        </div>

                        {/* Header Row */}
                        <div className="row p-2 table-secondary mx-0">
                            <div className="col-3"></div>
                            {columns.map((col, index) => (
                                <div
                                    key={index}
                                    className="col font-weight-bold text-center fs-8"
                                >
                                    {col.year || "Audit Tanggal"}
                                </div>
                            ))}
                        </div>

                        {/* Data Rows */}
                        {laporanLabaRugiLabels.map((label, rowIndex) => (
                            <div
                                className="row p-1 underline fs-8 m-0 align-items-center"
                                key={rowIndex}
                            >
                                <div className="col-3">
                                    <strong>{label.label}</strong>
                                </div>
                                {columns.map((col, colIndex) => (
                                    <div key={colIndex} className="col">
                                        <InputDecimalNumberBadge
                                            name={label.value}
                                            badge={"Rp"}
                                            badgePosition={"front"}
                                            value={
                                                col.data &&
                                                (col.data[label.value] || 0)
                                            }
                                            readOnly={true}
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="tab-pane" id="tab_default_2">
                    <div>
                        <div className="d-flex justify-content-between py-4">
                            <div className="fs-7 fw-bold">Tabel Output</div>
                        </div>
                        {/* Header Row */}
                        <div className="row p-2 table-secondary mx-0">
                            <div className="col-3"></div>
                            {columns.map((col, index) => (
                                <div
                                    key={index}
                                    className="col font-weight-bold text-center fs-8"
                                >
                                    {col.year || "Audit Tanggal"}
                                </div>
                            ))}
                        </div>
                        {/* Data Rows */}
                        {outputLabels.map((label, rowIndex) => (
                            <div
                                className="row p-1 underline fs-8 m-0 align-items-center"
                                key={rowIndex}
                            >
                                <div className="col-3">
                                    <strong>{label.label}</strong>
                                </div>
                                {columns.map((col, colIndex) => (
                                    <div key={colIndex} className="col">
                                        {outputLabelRp.includes(label.value) ? (
                                            <InputDecimalNumberBadge
                                                name={label.value}
                                                badge={"Rp"}
                                                badgePosition={"front"}
                                                value={
                                                    col.data &&
                                                    (col.data[label.value] || 0)
                                                }
                                                readOnly={true}
                                            />
                                        ) : outputLabelX.includes(
                                              label.value,
                                          ) ? (
                                            <InputDecimalNumberBadge
                                                name={label.value}
                                                className="text-right"
                                                badge={"X"}
                                                badgePosition={"back"}
                                                value={
                                                    col.data &&
                                                    (col.data[label.value] || 0)
                                                }
                                                readOnly={true}
                                                formatText={false}
                                            />
                                        ) : label.value == "rasio_output" ? (
                                            <InputForm
                                                name={label.value}
                                                className="text-right"
                                                label=""
                                                value={
                                                    col.data &&
                                                    (col.data[label.value] || 0)
                                                }
                                                errorMessage=""
                                                readOnly={true}
                                            />
                                        ) : (
                                            <InputDecimalNumberBadge
                                                name={label.value}
                                                className="text-right"
                                                badge={"%"}
                                                badgePosition={"back"}
                                                value={
                                                    col.data &&
                                                    (col.data[label.value] || 0)
                                                }
                                                readOnly={true}
                                                formatText={false}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FormSimulasi;
