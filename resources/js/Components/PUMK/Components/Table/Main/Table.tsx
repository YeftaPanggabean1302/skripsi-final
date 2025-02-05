import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import Axios from "axios";
import { dateFormat, toCurrency } from "@/Utils/utils";
import SelectBox from "../../Inputs/SelectBox";
import { DataPerPage } from "@/Enums/DataPerPage";

interface TableProps {
    columns: { header: string; accessorKey: string }[];
    apiEndpoint: string;
    linkDetail: string;
    toCurrencyColumn: string[];
    dateFormatColumn: string[];
    yearFormatColumn: string[];
    addClassCard: string;
    addClassTable: string;
    isPagination: boolean;
    searchTerm: string;
    yearFilter: string | number;
    statusFilter: string | number;
    startDate: string | number;
    endDate: string | number;
    sortColumn: string | null;
    sortOrder: "asc" | "desc" | null;
    setSortColumn: (column: string | null) => void;
    setSortOrder: (order: any) => void;
    showYearFilter: boolean;
    showStatusFilter: boolean;
}

const Table = ({
    columns,
    apiEndpoint,
    linkDetail,
    toCurrencyColumn,
    dateFormatColumn,
    yearFormatColumn,
    addClassCard,
    addClassTable,
    isPagination,
    searchTerm,
    yearFilter,
    statusFilter,
    startDate,
    endDate,
    sortColumn,
    sortOrder,
    setSortColumn,
    setSortOrder,
    showYearFilter,
    showStatusFilter,
}: TableProps) => {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalData, setTotalData] = useState(0);
    const [dataPerPage, setDataPerPage] = useState<string | number>("10");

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
        sortColumn,
        sortOrder,
    ]);

    useEffect(() => {
        setPage(1);
    }, [
        searchTerm,
        yearFilter,
        statusFilter,
        startDate,
        endDate,
        dataPerPage,
        sortColumn,
        sortOrder,
    ]);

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
                    sortColumn: sortColumn ?? null,
                    sortOrder: sortOrder ?? "asc",
                },
            });

            setData(response.data.data.data);
            setTotalPages(response.data.data.last_page ?? "1");
            setTotalData(response.data.data.total);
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
                                                    : col.header === "Alamat"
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
                                    overflowY: "auto",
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
                                                            <i
                                                                className="fa fa-arrow-right"
                                                                style={{
                                                                    color: "var(--primary-pumk)",
                                                                }}
                                                            ></i>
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
                                                                    ? "badge badge-success-pumk"
                                                                    : [
                                                                          "terlambat",
                                                                      ].includes(
                                                                          row[
                                                                              col
                                                                                  .accessorKey
                                                                          ],
                                                                      )
                                                                    ? "badge badge-danger-pumk"
                                                                    : "badge badge-warning-pumk"
                                                            }
                                                        >
                                                            {row[
                                                                col.accessorKey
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
                                                        toCurrency(
                                                            row[
                                                                col.accessorKey
                                                            ],
                                                        )
                                                    ) : dateFormatColumn.includes(
                                                          col.accessorKey,
                                                      ) ? (
                                                        row[col.accessorKey] ? (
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
                                                if (endPage - startPage < 4) {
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
                                                                    setPage(i)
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
                                                        page < totalPages) ||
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
                                            onChange={(value) =>
                                                setDataPerPage(value)
                                            }
                                            defaultValue={dataPerPage}
                                            placeholderOptions={""}
                                            showPlaceHolder={false}
                                            addStyle={{
                                                width: "34%",
                                                borderRadius: "9px",
                                                borderColor:
                                                    "var(--primary-pumk)",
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
    );
};

export default Table;
