import React, { useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import { YearList } from "@/Enums/YearList";
import { StatusList } from "@/Enums/StatusList";
import FilterBox from "../Inputs/FilterBox";
import TableMemo from "./MemoPenyaluran/TableMemo";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import axios from "axios";
import Select from "react-dropdown-select";

interface TableProps {
    apiModalEndpoint?: string;
    linkDetail: string;
    columns: { header: string; accessorKey: string }[];
    apiEndpoint: string;
    showSearch?: boolean;
    showSektorFilter?: boolean;
    toCurrencyColumn?: string[];
    toCurrencyOnlyColumn?: string[];
    dateFormatColumn?: string[];
    yearFormatColumn?: string[];
    addClassCard?: string;
    addClassTable?: string;
    isPagination?: boolean;
    showButtonAdd?: boolean;
    disableButtonAdd?: boolean;
    showYearFilter?: boolean;
    sektorOption: { value: string; label: string }[];
    showStatusFilter?: boolean;
    truncateColumns?: { accessorKey: string; maxLength: number }[];
    centerTextColumns?: string[];
    capitalizeColumns?: string[];
    snakeCaseColumns?: string[];
}

const TableMemoPenyaluran = ({
    columns,
    apiEndpoint,
    apiModalEndpoint,
    linkDetail,
    showSearch = true,
    showSektorFilter = true,
    toCurrencyColumn = [],
    toCurrencyOnlyColumn = [],
    dateFormatColumn = [],
    yearFormatColumn = [],
    addClassTable = "",
    isPagination = true,
    truncateColumns = [],
    sektorOption,
}: TableProps) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [sektorFilter, setSektorFilter] = useState<string | number>("");

    const sektorOptions = [
        { value: "", label: "Semua Sektor" },
        ...sektorOption,
    ];

    return (
        <>
            {/* Filters */}
            <div className="row mb-2 align-items-center">
                <div className="col-auto d-flex align-items-center">
                    <label className="me-2 mb-0" style={{ fontWeight: 500 }}>
                        Sektor TJSL :
                    </label>
                    <div style={{ minWidth: 220 }}>
                        <Select
                            placeholder="Pilih sektor TJSL"
                            className="ml-3 px-2 text-primary-tjsl"
                            style={{
                                minWidth: "17vw",
                                backgroundColor: "#FFFFFF",
                                borderRadius: "8px",
                                fontSize: "0.9rem",
                            }}
                            options={sektorOptions}
                            values={
                                sektorFilter
                                    ? [
                                          sektorOptions.find(
                                              (opt) =>
                                                  opt.value === sektorFilter,
                                          ) || sektorOptions[0],
                                      ]
                                    : []
                            }
                            onChange={(opt) =>
                                setSektorFilter(
                                    opt && opt[0] ? opt[0].value : "",
                                )
                            }
                        />
                    </div>
                </div>
            </div>
            {/* Table */}
            <div className="card card-border mt-3">
                <TableMemo
                    columns={columns}
                    apiEndpoint={apiEndpoint}
                    linkDetail={linkDetail}
                    sektorFilter={sektorFilter}
                    toCurrencyColumn={toCurrencyColumn}
                    toCurrencyOnlyColumn={toCurrencyOnlyColumn}
                    dateFormatColumn={dateFormatColumn}
                    yearFormatColumn={yearFormatColumn}
                    addClassTable={addClassTable}
                    isPagination={isPagination}
                    truncateColumns={truncateColumns}
                    showSektorFilter={showSektorFilter}
                />
            </div>
        </>
    );
};

export default TableMemoPenyaluran;
