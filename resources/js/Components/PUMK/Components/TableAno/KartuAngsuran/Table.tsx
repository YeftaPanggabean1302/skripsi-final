import React, { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/inertia-react";
import SelectBox from "../../Inputs/SelectBox";
import Axios from "axios";
import { dateFormat, toCurrency } from "@/Utils/utils";
import { YearList } from "@/Enums/YearList";
import UploadModal from "../../ModalAno/UploadModal";

interface DataRow {
    [key: string]: any;
}

interface TableProps {
    id?: string;
    linkAdd: string;
    linkDetail: string;
    columns: { header: string; accessorKey: string }[];
    header?: string;
    apiEndpoint: string;
    showYearFilter?: boolean;
    showButtonAdd?: boolean;
    showSearch?: boolean;
    toCurrencyColumn?: string[];
    dateFormatColumn?: string[];
    yearFormatColumn?: string[];
    addClassCard?: string;
    addClassTable?: string;
}

const TablePUMK = ({
    id,
    linkAdd,
    columns,
    apiEndpoint,
    linkDetail,
    showSearch = true,
    showYearFilter = true,
    showButtonAdd = true,
    toCurrencyColumn = [],
    dateFormatColumn = [],
    yearFormatColumn = [],
    header,
    addClassCard = "",
    addClassTable = "",
}: TableProps) => {
    const [data, setData] = useState<DataRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [yearFilter, setYearFilter] = useState<string | number>("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedRowId, setSelectedRowId] = useState(null);
    const [isModalOpen, setModalOpen] = useState(false);
    const [modalData, setModalData] = useState<DataRow[]>([]);

    const handleOpenModal = (id) => {
        setSelectedRowId(id);
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setSelectedRowId(null);
    };

    useEffect(() => {
        fetchData();
    }, [searchTerm, yearFilter, page]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await Axios.get(apiEndpoint, {
                params: {
                    search: searchTerm,
                    year: showYearFilter ? yearFilter : undefined,
                    page,
                },
            });
            setData(response.data.data.data); // Adjust based on API response structure
            setTotalPages(response.data.data.last_page); // Adjust based on API response structure
        } catch (error) {
            // console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Filters */}
            <div className="row">
                <div className="col-3">
                    <div className="input-group">
                        {showSearch && (
                            <>
                                <input
                                    type="text"
                                    placeholder="Pencarian data ..."
                                    className="form-control"
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                />
                                <div className="input-group-btn">
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => setPage(1)}
                                    >
                                        <i className="fa fa-search"></i>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
                <div className="col-9 d-flex flex-row-reverse">
                    {showButtonAdd && (
                        <Link href={linkAdd}>
                            <button type="button" className="btn btn-primary">
                                <i className="fa fa-plus-circle"></i> Tambah
                                Baru
                            </button>
                        </Link>
                    )}
                    {showYearFilter && (
                        <div className="mr-3" style={{ width: "8em" }}>
                            <SelectBox
                                items={YearList}
                                onChange={setYearFilter}
                                defaultValue={yearFilter}
                                placeholderOptions={"Filter"}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="row mt-3">
                <div className="col-12">
                    <div className={`card p-3 ${addClassCard}`}>
                        <div className="card-body">
                            <table
                                className={`table table-hover table-fixed shadow ${addClassTable}`}
                                style={{ tableLayout: "auto" }}
                            >
                                <thead
                                    style={{
                                        fontSize: "0.9rem",
                                    }}
                                    className="table-secondary"
                                >
                                    <tr>
                                        {columns.map((col) => (
                                            <th
                                                key={col.header}
                                                className={"text-center"}
                                            >
                                                {col.header === "Bunga x% (Rp)"
                                                    ? `Bunga ${header}% (Rp)`
                                                    : col.header}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody
                                    style={{
                                        fontSize: "0.8rem",
                                        width: "auto",
                                        whiteSpace: "nowrap",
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
                                                            <>
                                                                {row[
                                                                    "status"
                                                                ] == "draft" ? (
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-secondary"
                                                                    >
                                                                        <i
                                                                            className="fa fa-lock"
                                                                            title="This row is active and cannot be removed"
                                                                        ></i>
                                                                    </button>
                                                                ) : (
                                                                    <button
                                                                        className="btn btn-light"
                                                                        onClick={() =>
                                                                            handleOpenModal(
                                                                                row[
                                                                                    col
                                                                                        .accessorKey
                                                                                ],
                                                                            )
                                                                        }
                                                                    >
                                                                        <i className="fa fa-arrow-right"></i>
                                                                    </button>
                                                                )}
                                                                {selectedRowId ===
                                                                    row[
                                                                        col
                                                                            .accessorKey
                                                                    ] && (
                                                                    <UploadModal
                                                                        title="Upload Bukti Bayar"
                                                                        isOpen={
                                                                            isModalOpen
                                                                        }
                                                                        onClose={() =>
                                                                            setModalOpen(
                                                                                false,
                                                                            )
                                                                        }
                                                                        data={
                                                                            data
                                                                        }
                                                                        id={
                                                                            row.id
                                                                        }
                                                                    />
                                                                )}
                                                            </>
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
                                                                        ? "badge badge-success p-2"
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
                            <div className="d-flex justify-content-between">
                                <span
                                    style={{ fontSize: "0.8rem" }}
                                >{`Showing page ${page} of ${totalPages}`}</span>
                                <nav style={{ fontSize: "0.8rem" }}>
                                    <ul className="pagination">
                                        <li
                                            className={`page-item ${
                                                page === 1 ? "disabled" : ""
                                            }`}
                                        >
                                            <button
                                                className="page-link"
                                                onClick={() =>
                                                    setPage((prev) =>
                                                        Math.max(prev - 1, 1),
                                                    )
                                                }
                                            >
                                                Previous
                                            </button>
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
                                                            className="page-link"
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
                                            className={`page-item ${
                                                page === totalPages
                                                    ? "disabled"
                                                    : ""
                                            }`}
                                        >
                                            <button
                                                className="page-link"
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
                                            </button>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TablePUMK;
