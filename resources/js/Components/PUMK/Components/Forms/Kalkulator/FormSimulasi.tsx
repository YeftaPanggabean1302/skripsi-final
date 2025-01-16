import React, { useEffect, useState } from "react";
import InputDecimalNumberBadge from "../InputDecimalNumberBadge";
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
                    <div>
                        <div className="d-flex justify-content-between pt-4">
                            <h5>Ikhtisar Keuangan</h5>
                            <button
                                onClick={addColumn}
                                className={`btn mb-3 ${
                                    columns.length >= 3
                                        ? "btn-secondary"
                                        : "btn-primary"
                                }`}
                                disabled={columns.length >= 3}
                            >
                                Tambah Kolom
                            </button>
                        </div>

                        {/* Header Row */}
                        <div className="row p-1 table-secondary">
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
                                        />
                                    ) : (
                                        <label className="m-1 small">
                                            <strong>Audit:</strong>
                                        </label>
                                    )}
                                    <SelectBox
                                        addClass="m-1 small"
                                        items={YearList}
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
                                    />
                                    {index == 2 ? (
                                        <button
                                            className="btn btn-secondary btn-sm m-1"
                                            onClick={() =>
                                                deleteColumn(col.colIndex)
                                            }
                                        >
                                            <i className="fa fa-trash-o"></i>
                                        </button>
                                    ) : (
                                        <></>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Data Rows */}
                        {ikhtisarLabels.map((label, rowIndex) => (
                            <div className="row p-2 underline" key={rowIndex}>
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

                    <div>
                        <div className="d-flex justify-content-between py-4">
                            <h5>Aktiva</h5>
                        </div>

                        {/* Header Row */}
                        <div className="row p-2 table-secondary">
                            <div className="col-3"></div>
                            {columns.map((col, index) => (
                                <div
                                    key={index}
                                    className="col font-weight-bold text-center"
                                >
                                    {col.year || "Audit Tanggal"}
                                </div>
                            ))}
                        </div>

                        {/* Data Rows */}
                        {aktivaLabels.map((label, rowIndex) => (
                            <div className="row p-1 underline" key={rowIndex}>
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

                    <div>
                        <div className="d-flex justify-content-between py-4">
                            <h5>Kewajiban & Modal</h5>
                        </div>

                        {/* Header Row */}
                        <div className="row p-2 table-secondary">
                            <div className="col-3"></div>
                            {columns.map((col, index) => (
                                <div
                                    key={index}
                                    className="col font-weight-bold text-center"
                                >
                                    {col.year || "Audit Tanggal"}
                                </div>
                            ))}
                        </div>

                        {/* Data Rows */}
                        {kewajibanModalLabels.map((label, rowIndex) => (
                            <div className="row p-1 underline" key={rowIndex}>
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

                    <div>
                        <div className="d-flex justify-content-between py-4">
                            <h5>Laporan Laba Rugi</h5>
                        </div>

                        {/* Header Row */}
                        <div className="row p-2 table-secondary">
                            <div className="col-3"></div>
                            {columns.map((col, index) => (
                                <div
                                    key={index}
                                    className="col font-weight-bold text-center"
                                >
                                    {col.year || "Audit Tanggal"}
                                </div>
                            ))}
                        </div>

                        {/* Data Rows */}
                        {laporanLabaRugiLabels.map((label, rowIndex) => (
                            <div className="row p-1 underline" key={rowIndex}>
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
                            <h5>Tabel Output</h5>
                        </div>
                        {/* Header Row */}
                        <div className="row p-2 table-secondary">
                            <div className="col-3"></div>
                            {columns.map((col, index) => (
                                <div
                                    key={index}
                                    className="col font-weight-bold text-center"
                                >
                                    {col.year || "Audit Tanggal"}
                                </div>
                            ))}
                        </div>
                        {/* Data Rows */}
                        {outputLabels.map((label, rowIndex) => (
                            <div className="row p-1 underline" key={rowIndex}>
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
