import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import Axios from "axios";
import { dateFormat, toCurrency, toCurrencyOnly } from "@/Utils/utils";
import SelectBox from "../../Inputs/SelectBox";
import { DataPerPage } from "@/Enums/DataPerPage";

interface TableProps {
    columns: { header: string; accessorKey: string }[];
    apiEndpoint: string;
    linkDetail: string;
    toCurrencyColumn: string[];
    toCurrencyOnlyColumn?: string[];
    dateFormatColumn: string[];
    yearFormatColumn: string[];
    apiModalEndpoint?: string;
    addClassTable?: string;
    addStyle?: {};
    isPagination?: boolean;
    sorting?: boolean;
    searchTerm?: string;
    yearFilter?: string | number;
    statusFilter?: string | number;
    statusTerkiniFilter?: string | number;
    lembagaFilter?: string | number;
    startDate?: string | number;
    endDate?: string | number;
    modulFilter?: string | number;
    sortColumn?: string | null;
    sortOrder?: "asc" | "desc" | null;
    setSortColumn?: (column: string | null) => void;
    setSortOrder?: (order: any) => void;
    showYearFilter?: boolean;
    showStatusFilter?: boolean;
    showStatusTerkiniFilter?: boolean;
    showLembagaFilter?: boolean;
    statusFilterMedia?: string | number;
    showStatusNotifikasiFilter?: boolean;
    showEntries?: boolean;
    modules?: string;
    modalHeader?: string;
    truncateColumns?: { accessorKey: string; maxLength: number }[];
    centerTextColumns?: string[]; // New property for centering text
    capitalizeColumns?: string[]; // New property for capitalizing column values
    snakeCaseColumns?: string[]; // New property for columns that need snake_case formatting
    minHeight?: string | number; // Add this prop
}

interface FormState {
    tanggal_pemenuhan: string;
    upload_file: File[] | null;
    covenant_dokumen_id: string | number;
}

interface FormRejectState {
    alasan: string;
}

const Table = ({
    columns,
    apiEndpoint,
    apiModalEndpoint,
    linkDetail,
    toCurrencyColumn,
    toCurrencyOnlyColumn = [],
    dateFormatColumn,
    yearFormatColumn,
    addClassTable = "",
    sorting = true,
    isPagination = true,
    searchTerm,
    yearFilter,
    statusFilter,
    sortColumn,
    sortOrder,
    setSortColumn,
    setSortOrder,
    showYearFilter,
    showStatusFilter,
    showEntries = true,
    addStyle = {},
    minHeight = "600px", // Default value, can be overridden
}: TableProps) => {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalData, setTotalData] = useState(0);
    const [dataPerPage, setDataPerPage] = useState<string | number>("10");
    const [isModalOpen, setModalOpen] = useState(false);
    const [isModalUploadOpen, setModalUploadOpen] = useState(false);
    const [isModalRejectOpen, setModalRejectOpen] = useState(false);
    const [uploadModalTitle, setUploadModalTitle] = useState("");
    const [uploadDate, setUploadDate] = useState("");
    const [dokumenId, setDokumenId] = useState("");
    const [modalid, setModalId] = useState("");
    const [angsuranDetail, setAngsuranDetail] = useState({});
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        tanggal_pemenuhan: null,
        upload_file: null,
        covenant_dokumen_id: null,
    });
    const [fromPages, setFromPages] = useState(0);
    const [toPages, setToPages] = useState(0);
    const [sortColumnMitra, setSortColumnMitra] = useState<string | null>(null);
    const [sortOrderMitra, setSortOrderMitra] = useState(null);

    const [rejectErrors, setRejectErrors] = useState<{
        [key: string]: string | null;
    }>({
        alasan: null,
    });

    useEffect(() => {
        fetchData();
    }, [
        searchTerm,
        yearFilter,
        page,
        dataPerPage,
        statusFilter,
        sortColumn,
        sortOrder,
        isModalUploadOpen == false,
        isModalRejectOpen == false,
    ]);

    useEffect(() => {
        setPage(1);
    }, [
        searchTerm,
        yearFilter,
        statusFilter,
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
                    status: showStatusFilter ? statusFilter : undefined,
                    year: showYearFilter ? yearFilter : undefined,
                    per_page: dataPerPage ?? 10,
                    page,
                    isPagination,
                    sortColumn: sortColumn ?? null,
                    sortOrder: sortOrder ?? "asc",
                },
            });

            setData(response.data.data.data);
            setTotalPages(response.data.data.last_page ?? "1");
            setTotalData(response.data.data.total);
            setFromPages(response.data.data.from ?? 0);
            setToPages(response.data.data.to ?? 0);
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

    const capitalizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    };

    return (
        <>
            {/* Table & Pagination Wrapper */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: minHeight,
                    height: "100%",
                    position: "relative", // Add relative positioning for absolute children
                }}
            >
                <div className="table-container" style={{ flex: 1 }}>
                    <table
                        className={`table mb-0 ${addClassTable}`}
                        style={{
                            ...addStyle,
                            tableLayout: "fixed", // Ensure columns align
                        }}
                    >
                        <thead className="fs-9">
                            <tr>
                                {columns.map((col) => (
                                    <th
                                        key={col.header}
                                        className={"text-center align-middle"}
                                        style={{
                                            width:
                                                toCurrencyColumn.includes(
                                                    col.accessorKey,
                                                ) ||
                                                toCurrencyOnlyColumn.includes(
                                                    col.accessorKey,
                                                )
                                                    ? "17%"
                                                    : col.header === "Alamat"
                                                    ? "30%"
                                                    : "",
                                        }}
                                        onClick={() =>
                                            handleSort(col.accessorKey)
                                        }
                                    >
                                        <div className="d-flex justify-content-center align-items-center">
                                            <span>
                                                {col.header == "Action"
                                                    ? "Aksi"
                                                    : col.header}
                                            </span>
                                            {![
                                                "Action",
                                                "Gambar",
                                                "Detil",
                                                "Detail",
                                            ].includes(col.header) &&
                                                sorting && (
                                                    <span className="ml-1">
                                                        {sortOrder === null ? (
                                                            <svg
                                                                width="18"
                                                                height="18"
                                                                viewBox="0 0 21 21"
                                                                fill="none"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                style={{
                                                                    cursor: "pointer",
                                                                }}
                                                            >
                                                                <path
                                                                    d="M7.17188 17.1673V8.83398M7.17188 17.1673L4.67188 14.6673M7.17188 17.1673L9.67188 14.6673M13.8385 3.83398V12.1673M13.8385 3.83398L16.3385 6.33398M13.8385 3.83398L11.3385 6.33398"
                                                                    stroke="black"
                                                                    strokeWidth="2"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                />
                                                            </svg>
                                                        ) : (
                                                            sortColumn ===
                                                                col.accessorKey && (
                                                                <span
                                                                    style={{
                                                                        cursor: "pointer",
                                                                    }}
                                                                >
                                                                    {sortOrder ===
                                                                    "asc" ? (
                                                                        <i
                                                                            className="fa fa-arrow-up fs-9"
                                                                            aria-hidden="true"
                                                                        />
                                                                    ) : (
                                                                        <i
                                                                            className="fa fa-arrow-down fs-9"
                                                                            aria-hidden="true"
                                                                        />
                                                                    )}
                                                                </span>
                                                            )
                                                        )}
                                                    </span>
                                                )}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                    </table>
                    {/* Scrollable tbody */}
                    <div
                        style={{
                            overflowY: "auto",
                            maxHeight:
                                typeof minHeight === "number"
                                    ? minHeight - 120 // Adjust for header/pagination
                                    : `calc(${minHeight} - 120px)`,
                        }}
                        className="table-scroll-transparent"
                    >
                        <table
                            className={`table ${addClassTable} mb-0`}
                            style={{
                                ...addStyle,
                                tableLayout: "fixed",
                            }}
                        >
                            <colgroup>
                                {columns.map((col, idx) => (
                                    <col key={col.accessorKey || idx} />
                                ))}
                            </colgroup>
                            <tbody
                                style={{
                                    fontSize: "0.8rem",
                                }}
                            >
                                {loading && (
                                    <tr
                                        style={{
                                            height:
                                                typeof minHeight === "number"
                                                    ? `${minHeight - 200}px`
                                                    : minHeight
                                                    ? `calc(${minHeight} - 200px)`
                                                    : "500px",
                                        }}
                                    >
                                        <td
                                            colSpan={columns.length}
                                            className="text-center align-middle"
                                        >
                                            <div className="d-flex justify-content-center align-items-center h-100">
                                                <i className="fa fa-spinner fa-pulse fa-3x fa-fw"></i>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                                {!loading && data.length == 0 ? (
                                    <tr>
                                        <td
                                            colSpan={columns.length}
                                            className="text-center align-middle"
                                            style={{
                                                height: "300px", // Adjust as needed for vertical centering
                                                verticalAlign: "middle",
                                                borderStyle: "none",
                                                fontSize: "1.3rem",
                                                fontWeight: "bold",
                                                padding: 0,
                                            }}
                                        >
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    height: "100%",
                                                    width: "100%",
                                                }}
                                            >
                                                Data Tidak Ditemukan
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    !loading &&
                                    data.map((row, index) => (
                                        <tr
                                            key={index}
                                            style={{
                                                backgroundColor: row.angsuran_ke
                                                    ? row.angsuran_ke == 0
                                                        ? "#e6fef7"
                                                        : "transparent"
                                                    : "transparent",
                                                color: row.angsuran_ke
                                                    ? row.angsuran_ke == 0
                                                        ? "black"
                                                        : "black"
                                                    : "black",
                                            }}
                                        >
                                            {columns.map((col) => {
                                                const value =
                                                    row[col.accessorKey];

                                                return (
                                                    <td
                                                        key={col.accessorKey}
                                                        className={
                                                            col.accessorKey ===
                                                                "id" ||
                                                            col.accessorKey ===
                                                                "status" ||
                                                            col.accessorKey ===
                                                                "request_status" ||
                                                            yearFormatColumn.includes(
                                                                col.accessorKey,
                                                            ) ||
                                                            dateFormatColumn.includes(
                                                                col.accessorKey,
                                                            )
                                                                ? "text-center align-middle"
                                                                : toCurrencyColumn.includes(
                                                                      col.accessorKey,
                                                                  ) ||
                                                                  toCurrencyOnlyColumn.includes(
                                                                      col.accessorKey,
                                                                  )
                                                                ? "text-right align-middle"
                                                                : col.accessorKey ===
                                                                  "alasan"
                                                                ? "align-middle break-word"
                                                                : "align-middle"
                                                        }
                                                    >
                                                        {col.accessorKey ===
                                                        "status" ? (
                                                            <div
                                                                className={
                                                                    [
                                                                        "selesai",
                                                                        "tepat waktu",
                                                                        "active",
                                                                        "Disetujui",
                                                                    ].includes(
                                                                        row[
                                                                            col
                                                                                .accessorKey
                                                                        ],
                                                                    )
                                                                        ? "badge badge-success-tjsl"
                                                                        : [
                                                                              "terlambat",
                                                                              "inactive",
                                                                              "Ditolak",
                                                                          ].includes(
                                                                              row[
                                                                                  col
                                                                                      .accessorKey
                                                                              ],
                                                                          )
                                                                        ? "badge badge-danger-tjsl"
                                                                        : [
                                                                              "jatuh tempo",
                                                                          ].includes(
                                                                              row[
                                                                                  col
                                                                                      .accessorKey
                                                                              ],
                                                                          )
                                                                        ? "badge badge-info-tjsl"
                                                                        : [
                                                                              "draft",
                                                                              "Draft",
                                                                          ].includes(
                                                                              row[
                                                                                  col
                                                                                      .accessorKey
                                                                              ],
                                                                          )
                                                                        ? "badge badge-warning-tjsl"
                                                                        : "badge badge-secondary-tjsl"
                                                                }
                                                            >
                                                                {capitalizeFirstLetter(
                                                                    row[
                                                                        col
                                                                            .accessorKey
                                                                    ] ===
                                                                        "active"
                                                                        ? "Aktif"
                                                                        : row[
                                                                              col
                                                                                  .accessorKey
                                                                          ] ===
                                                                          "inactive"
                                                                        ? "Non-Aktif"
                                                                        : row[
                                                                              col
                                                                                  .accessorKey
                                                                          ],
                                                                )}
                                                            </div>
                                                        ) : col.accessorKey ===
                                                          "request_status" ? (
                                                            <div
                                                                className={
                                                                    [
                                                                        "Terpenuhi",
                                                                    ].includes(
                                                                        row[
                                                                            col
                                                                                .accessorKey
                                                                        ],
                                                                    )
                                                                        ? "badge badge-success-tjsl"
                                                                        : [
                                                                              "Ditolak",
                                                                          ].includes(
                                                                              row[
                                                                                  col
                                                                                      .accessorKey
                                                                              ],
                                                                          )
                                                                        ? "badge badge-danger-tjsl"
                                                                        : [
                                                                              "Belum Jatuh Tempo",
                                                                          ].includes(
                                                                              row[
                                                                                  col
                                                                                      .accessorKey
                                                                              ],
                                                                          )
                                                                        ? "badge badge-secondary-tjsl"
                                                                        : [
                                                                              "Jatuh Tempo",
                                                                          ].includes(
                                                                              row[
                                                                                  col
                                                                                      .accessorKey
                                                                              ],
                                                                          )
                                                                        ? "badge badge-info-tjsl"
                                                                        : "badge badge-warning-tjsl"
                                                                }
                                                            >
                                                                {capitalizeFirstLetter(
                                                                    row[
                                                                        col
                                                                            .accessorKey
                                                                    ],
                                                                )}
                                                            </div>
                                                        ) : toCurrencyColumn.includes(
                                                              col.accessorKey,
                                                          ) ? (
                                                            toCurrency(
                                                                row[
                                                                    col
                                                                        .accessorKey
                                                                ],
                                                            )
                                                        ) : toCurrencyOnlyColumn.includes(
                                                              col.accessorKey,
                                                          ) ? (
                                                            toCurrencyOnly(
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
                                                        ) : col.accessorKey ===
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
                                                                        color: "var(--primary-tjsl)",
                                                                    }}
                                                                ></i>
                                                            </Link>
                                                        ) : (
                                                            value
                                                        )}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination */}
                {isPagination && (
                    <div
                        style={{
                            position: "absolute",
                            left: 0,
                            bottom: 0,
                            width: "100%",
                            background: "#fff",
                            zIndex: 2,
                            marginTop: 0,
                            height: "9%",
                            padding: "0.1rem 0",
                        }}
                    >
                        <div className="d-flex justify-content-between mt-4 flex-wrap">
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
                                                    Math.max(prev - 1, 1),
                                                )
                                            }
                                        >
                                            Prev
                                        </span>
                                    </li>
                                    {(() => {
                                        const paginationItems = [];
                                        let startPage = Math.max(1, page - 2);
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
                                                            setPage(totalPages)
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
                                            (page > 1 && page < totalPages) ||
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
                                {showEntries && (
                                    <>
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
                                                    "var(--primary-tjsl)",
                                                paddingLeft: "14px",
                                                cursor: "pointer",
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
                                    </>
                                )}
                                <span
                                    style={{
                                        fontSize: "0.8rem",
                                        padding: ".5rem",
                                        whiteSpace: "nowrap",
                                    }}
                                >{`Menampilkan ${fromPages} - ${toPages} dari ${totalData} data`}</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default Table;
