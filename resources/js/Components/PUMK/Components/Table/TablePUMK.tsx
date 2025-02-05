import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import Axios from "axios";
import { dateFormat, toCurrency } from "@/Utils/utils";
import { YearList } from "@/Enums/YearList";
import { StatusList } from "@/Enums/StatusList";
import InputForm from "../Forms/InputForms";
import "../../../../../css/table-pumk.css";
import FilterBox from "../Inputs/FilterBox";
import SelectBox from "../Inputs/SelectBox";
import { DataPerPage } from "@/Enums/DataPerPage";

interface DataRow {
    [key: string]: any;
}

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
    const [data, setData] = useState<DataRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [yearFilter, setYearFilter] = useState<string | number>("");
    const [statusFilter, setStatusFilter] = useState<string | number>("");
    const [dataPerPage, setDataPerPage] = useState<string | number>("10");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [startDate, setStartDate] = useState<string | number>("");
    const [endDate, setEndDate] = useState<string | number>("");
    const [totalData, setTotalData] = useState(0);
    const [sortColumn, setSortColumn] = useState<string | null>(null);
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">(null);

    useEffect(() => {
        fetchData();
    }, [
        searchTerm,
        yearFilter,
        page,
        dataPerPage,
        statusFilter,
        startDate,
        endDate,
    ]);

    useEffect(() => {
        setPage(1);
    }, [searchTerm, yearFilter, statusFilter, startDate, endDate, dataPerPage]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await Axios.get(apiEndpoint, {
                params: {
                    search: searchTerm,
                    year: showYearFilter ? yearFilter : undefined,
                    status: showStatusFilter ? statusFilter : undefined,
                    per_page: dataPerPage ?? 10,
                    start_date: startDate ? startDate : null,
                    end_date: endDate ? endDate : null,
                    page,
                    isPagination,
                },
            });

            setData(response.data.data.data); // Adjust based on API response structure
            setTotalPages(response.data.data.last_page ?? "1"); // Adjust based on API response structure
            setTotalData(response.data.data.total); // Show All data total
        } catch (error) {
            // console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSort = (accessorKey: string) => {
        if (sortColumn === accessorKey) {
            if (sortOrder === "desc") {
                setSortOrder(null);
                setSortColumn(null);
            } else {
                setSortOrder((prevOrder) =>
                    prevOrder === "asc" ? "desc" : "asc",
                );
            }
        } else {
            setSortColumn(accessorKey);
            setSortOrder("asc");
        }
    };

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
            <div className="row mt-3">
                <div className="col-12">
                    <div className={`card card-border ${addClassCard}`}>
                        <div className="card-body" style={{ padding: "0.8em" }}>
                            <table
                                className={`table table-hover table-fixed ${addClassTable}`}
                                style={{
                                    tableLayout: "auto",
                                }}
                            >
                                <thead
                                    style={{
                                        fontSize: "0.9rem",
                                        backgroundColor: "#F0F0F4",
                                        border: "1px solid rgb(207 207 217)",
                                    }}
                                >
                                    <tr>
                                        {columns.map((col) => (
                                            <th
                                                key={col.header}
                                                className={
                                                    "text-center align-middle"
                                                }
                                                style={{
                                                    width: toCurrencyColumn.includes(
                                                        col.accessorKey,
                                                    )
                                                        ? "15%"
                                                        : col.header ===
                                                          "Alamat"
                                                        ? "30%"
                                                        : "",
                                                }}
                                                onClick={() =>
                                                    handleSort(col.accessorKey)
                                                }
                                            >
                                                {col.header == "Action"
                                                    ? "Aksi"
                                                    : col.header}{" "}
                                                {col.header != "Action" &&
                                                    (sortOrder === null ? (
                                                        <svg
                                                            width="21"
                                                            height="21"
                                                            viewBox="0 0 21 21"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M7.17188 17.1673V8.83398M7.17188 17.1673L4.67188 14.6673M7.17188 17.1673L9.67188 14.6673M13.8385 3.83398V12.1673M13.8385 3.83398L16.3385 6.33398M13.8385 3.83398L11.3385 6.33398"
                                                                stroke="black"
                                                                stroke-width="2"
                                                                stroke-linecap="round"
                                                                stroke-linejoin="round"
                                                            />
                                                        </svg>
                                                    ) : (
                                                        sortColumn ===
                                                            col.accessorKey && (
                                                            <span>
                                                                {sortOrder ===
                                                                "asc" ? (
                                                                    <i
                                                                        className="fa fa-arrow-up"
                                                                        aria-hidden="true"
                                                                    />
                                                                ) : (
                                                                    <i
                                                                        className="fa fa-arrow-down"
                                                                        aria-hidden="true"
                                                                    />
                                                                )}
                                                            </span>
                                                        )
                                                    ))}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody
                                    style={{
                                        fontSize: "0.8rem",
                                    }}
                                >
                                    {loading && (
                                        <tr>
                                            <td
                                                colSpan={columns.length}
                                                className="text-center"
                                            >
                                                Loading...
                                            </td>
                                        </tr>
                                    )}
                                    {!loading && data.length == 0 ? (
                                        <tr>
                                            <td
                                                colSpan={columns.length}
                                                className="text-center"
                                            >
                                                No data available
                                            </td>
                                        </tr>
                                    ) : (
                                        data.map((row, index) => (
                                            <tr key={index}>
                                                {columns.map((col) => (
                                                    <td
                                                        key={col.accessorKey}
                                                        className={
                                                            col.accessorKey ===
                                                                "id" ||
                                                            col.accessorKey ===
                                                                "status" ||
                                                            yearFormatColumn.includes(
                                                                col.accessorKey,
                                                            ) ||
                                                            dateFormatColumn.includes(
                                                                col.accessorKey,
                                                            )
                                                                ? "text-center align-middle"
                                                                : toCurrencyColumn.includes(
                                                                      col.accessorKey,
                                                                  )
                                                                ? "text-right align-middle"
                                                                : "align-middle"
                                                        }
                                                    >
                                                        {col.accessorKey ===
                                                        "id" ? (
                                                            <Link
                                                                href={`${linkDetail}/${
                                                                    row[
                                                                        col
                                                                            .accessorKey
                                                                    ]
                                                                }`}
                                                            >
                                                                <i className="fa fa-arrow-right"></i>
                                                            </Link>
                                                        ) : col.accessorKey ===
                                                          "status" ? (
                                                            <div
                                                                className={
                                                                    [
                                                                        "selesai",
                                                                        "tepat waktu",
                                                                    ].includes(
                                                                        row[
                                                                            col
                                                                                .accessorKey
                                                                        ],
                                                                    )
                                                                        ? "badge badge-selesai"
                                                                        : [
                                                                              "terlambat",
                                                                          ].includes(
                                                                              row[
                                                                                  col
                                                                                      .accessorKey
                                                                              ],
                                                                          )
                                                                        ? "badge badge-danger p-2"
                                                                        : "badge badge-secondary p-2"
                                                                }
                                                            >
                                                                {row[
                                                                    col
                                                                        .accessorKey
                                                                ]
                                                                    .charAt(0)
                                                                    .toUpperCase() +
                                                                    row[
                                                                        col
                                                                            .accessorKey
                                                                    ].slice(1)}
                                                            </div>
                                                        ) : toCurrencyColumn.includes(
                                                              col.accessorKey,
                                                          ) ? (
                                                            // If the column key is in `toCurrency` and the value is a number, format it
                                                            toCurrency(
                                                                row[
                                                                    col
                                                                        .accessorKey
                                                                ],
                                                            )
                                                        ) : dateFormatColumn.includes(
                                                              col.accessorKey,
                                                          ) ? (
                                                            row[
                                                                col.accessorKey
                                                            ] ? (
                                                                dateFormat(
                                                                    row[
                                                                        col
                                                                            .accessorKey
                                                                    ],
                                                                )
                                                            ) : (
                                                                ""
                                                            )
                                                        ) : (
                                                            // Default case for any other column values
                                                            row[col.accessorKey]
                                                        )}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                            {/* Pagination */}
                            {isPagination && (
                                <>
                                    <div className="d-flex justify-content-between mt-4">
                                        <nav style={{ fontSize: "0.8rem" }}>
                                            <ul className="pagination">
                                                <li
                                                    className={`page-item mt-1 fs-9 ${
                                                        page > 1 ? "active" : ""
                                                    }`}
                                                >
                                                    <span
                                                        className="prev-page"
                                                        onClick={() =>
                                                            setPage((prev) =>
                                                                Math.max(
                                                                    prev - 1,
                                                                    1,
                                                                ),
                                                            )
                                                        }
                                                    >
                                                        Prev
                                                    </span>
                                                </li>
                                                {(() => {
                                                    const paginationItems = [];
                                                    let startPage = Math.max(
                                                        1,
                                                        page - 2,
                                                    );
                                                    const endPage = Math.min(
                                                        totalPages,
                                                        startPage + 4,
                                                    );

                                                    // Adjust start page if we're near the end
                                                    if (
                                                        endPage - startPage <
                                                        4
                                                    ) {
                                                        startPage = Math.max(
                                                            1,
                                                            endPage - 4,
                                                        );
                                                    }

                                                    // Generate page numbers
                                                    for (
                                                        let i = startPage;
                                                        i <= endPage;
                                                        i++
                                                    ) {
                                                        paginationItems.push(
                                                            <li
                                                                key={i}
                                                                className={`page-item ${
                                                                    page === i
                                                                        ? "active"
                                                                        : ""
                                                                }`}
                                                            >
                                                                <button
                                                                    className="page-link fs-9 "
                                                                    onClick={() =>
                                                                        setPage(
                                                                            i,
                                                                        )
                                                                    }
                                                                >
                                                                    {i}
                                                                </button>
                                                            </li>,
                                                        );
                                                    }

                                                    // Add ellipsis and the last page if needed
                                                    if (endPage < totalPages) {
                                                        paginationItems.push(
                                                            <li
                                                                className="page-item disabled"
                                                                key="ellipsis"
                                                            >
                                                                <span className="page-link">
                                                                    ...
                                                                </span>
                                                            </li>,
                                                        );
                                                        paginationItems.push(
                                                            <li className="page-item">
                                                                <button
                                                                    className="page-link"
                                                                    onClick={() =>
                                                                        setPage(
                                                                            totalPages,
                                                                        )
                                                                    }
                                                                >
                                                                    {totalPages}
                                                                </button>
                                                            </li>,
                                                        );
                                                    }

                                                    return paginationItems;
                                                })()}
                                                <li
                                                    className={`page-item mt-1 ${
                                                        (page > 1 &&
                                                            page <
                                                                totalPages) ||
                                                        page === 1
                                                            ? "active"
                                                            : ""
                                                    }`}
                                                >
                                                    <span
                                                        className="next-page"
                                                        onClick={() =>
                                                            setPage((prev) =>
                                                                Math.min(
                                                                    prev + 1,
                                                                    totalPages,
                                                                ),
                                                            )
                                                        }
                                                    >
                                                        Next
                                                    </span>
                                                </li>
                                            </ul>
                                        </nav>
                                        <div className="d-flex">
                                            <span
                                                className="p-2"
                                                style={{
                                                    fontSize: "0.8rem",
                                                }}
                                            >
                                                Show
                                            </span>
                                            <SelectBox
                                                items={DataPerPage}
                                                onChange={setDataPerPage}
                                                defaultValue={dataPerPage}
                                                placeholderOptions={""}
                                                showPlaceHolder={false}
                                                addStyle={{
                                                    width: "34%",
                                                    borderRadius: "9px",
                                                    borderColor: "#016A4B",
                                                    paddingLeft: "14px",
                                                }}
                                            />
                                            <span
                                                className="p-2"
                                                style={{
                                                    fontSize: "0.8rem",
                                                }}
                                            >
                                                Entries
                                            </span>
                                            <span
                                                style={{
                                                    fontSize: "0.8rem",
                                                    width: "100%",
                                                    padding: ".5rem",
                                                }}
                                            >{`Menampilkan ${page} - ${totalPages} dari ${totalData}`}</span>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TablePUMK;
