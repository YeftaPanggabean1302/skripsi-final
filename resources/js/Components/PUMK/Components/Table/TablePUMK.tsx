import React, { useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import { YearList } from "@/Enums/YearList";
import { StatusList } from "@/Enums/StatusList";
import InputForm from "../Forms/InputForms";
import FilterBox from "../Inputs/FilterBox";
import Table from "./Main/Table";
import "../../../../../css/table-pumk.css";

interface TableProps {
    linkAdd: string;
    linkDetail: string;
    columns: { header: string; accessorKey: string }[];
    apiEndpoint: string;
    showYearFilter?: boolean;
    showStatusFilter?: boolean;
    showButtonAdd?: boolean;
    showSearch?: boolean;
    showRangedDateFilter?: boolean;
    toCurrencyColumn?: string[];
    replaceBrower?: boolean;
    dateFormatColumn?: string[];
    yearFormatColumn?: string[];
    addClassCard?: string;
    addClassTable?: string;
    isPagination?: boolean;
}

const TablePUMK = ({
    linkAdd,
    columns,
    apiEndpoint,
    linkDetail,
    showSearch = true,
    showYearFilter = true,
    showStatusFilter = true,
    showButtonAdd = true,
    showRangedDateFilter = false,
    toCurrencyColumn = [],
    dateFormatColumn = [],
    yearFormatColumn = [],
    addClassCard = "p-3",
    addClassTable = "",
    isPagination = true,
}: TableProps) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [yearFilter, setYearFilter] = useState<string | number>("");
    const [statusFilter, setStatusFilter] = useState<string | number>("");
    const [startDate, setStartDate] = useState<string | number>("");
    const [endDate, setEndDate] = useState<string | number>("");
    const [sortColumn, setSortColumn] = useState<string | null>(null);
    const [sortOrder, setSortOrder] = useState(null);

    return (
        <>
            {/* Filters */}
            <div className="search-container">
                <div className={`col-4 ${showSearch ? "search-bar" : ""}`}>
                    {showSearch && (
                        <>
                            <span className="search-icon">
                                <i
                                    className="fa fa-search"
                                    aria-hidden="true"
                                ></i>
                            </span>
                            <input
                                type="text"
                                placeholder="Pencarian data ..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </>
                    )}
                </div>
                <div className="col-8 filter-options d-flex flex-row-reverse">
                    {showButtonAdd && (
                        <Link href={linkAdd}>
                            <button type="button" className="add-button">
                                <i className="fa fa-plus-circle"></i> Tambah
                                Baru
                            </button>
                        </Link>
                    )}

                    {showYearFilter && (
                        <FilterBox
                            items={YearList}
                            onChange={setYearFilter}
                            defaultValue={yearFilter}
                            placeholderOptions={"Tahun"}
                            selectAll={true}
                            addStyle={{
                                fontSize: "0.9rem",
                                minWidth: "fit-content",
                            }}
                        />
                    )}

                    {showStatusFilter && (
                        <FilterBox
                            items={StatusList}
                            onChange={setStatusFilter}
                            defaultValue={statusFilter}
                            placeholderOptions={"Status"}
                            selectAll={true}
                            addStyle={{
                                fontSize: "0.9rem",
                                minWidth: "fit-content",
                            }}
                        />
                    )}

                    {showRangedDateFilter && (
                        <>
                            <div className="col-3">
                                <InputForm
                                    type="date"
                                    label={"End"}
                                    name="end_date"
                                    onChange={setEndDate}
                                />
                            </div>
                            <div className="col-3">
                                <InputForm
                                    type="date"
                                    label="Start"
                                    name="start_date"
                                    onChange={setStartDate}
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Table */}
            <Table
                columns={columns}
                apiEndpoint={apiEndpoint}
                linkDetail={linkDetail}
                toCurrencyColumn={toCurrencyColumn}
                dateFormatColumn={dateFormatColumn}
                yearFormatColumn={yearFormatColumn}
                addClassCard={addClassCard}
                addClassTable={addClassTable}
                isPagination={isPagination}
                searchTerm={searchTerm}
                yearFilter={yearFilter}
                statusFilter={statusFilter}
                startDate={startDate}
                endDate={endDate}
                sortColumn={sortColumn}
                sortOrder={sortOrder}
                setSortColumn={setSortColumn}
                setSortOrder={setSortOrder}
                showYearFilter={showYearFilter}
                showStatusFilter={showStatusFilter}
            />
        </>
    );
};

export default TablePUMK;
