import React, { useEffect, useState } from "react";
import Axios from "axios";
import { toCurrency, toCurrencyOnly } from "@/Utils/utils";
import { DataPerPage } from "@/Enums/DataPerPage";
import SelectBox from "../../Inputs/SelectBox";

interface TableProps {
    columns: { header: string; accessorKey: string }[];
    apiEndpoint: string;
    linkDetail?: string;
    toCurrencyColumn?: string[];
    toCurrencyOnlyColumn?: string[];
    dateFormatColumn?: string[];
    sektorFilter?: string | number;
    yearFormatColumn?: string[];
    addClassTable?: string;
    addStyle?: {};
    isPagination?: boolean;
    showSektorFilter?: boolean;
    showEntries?: boolean;
    truncateColumns?: { accessorKey: string; maxLength: number }[];
    minHeight?: string | number;
    data?: any[];
}

const Table = ({
    columns,
    apiEndpoint,
    addClassTable = "",
    data: dataProp,
    toCurrencyColumn = [],
    toCurrencyOnlyColumn = [],
    isPagination = true,
    addStyle = {},
    minHeight = "600px",
    truncateColumns = [],
    showEntries = true,
    sektorFilter,
    showSektorFilter,
}: TableProps) => {
    const [data, setData] = useState<any[]>(dataProp || []);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalData, setTotalData] = useState(0);
    const [dataPerPage, setDataPerPage] = useState<string | number>("10");
    const [fromPages, setFromPages] = useState(0);
    const [toPages, setToPages] = useState(0);

    useEffect(() => {
        if (Array.isArray(dataProp) && dataProp.length > 0) {
            setData(dataProp);
            setTotalPages(1);
            setTotalData(dataProp.length);
            setFromPages(1);
            setToPages(dataProp.length);
        } else {
            fetchData();
        }
    }, [page, dataPerPage, dataProp, sektorFilter]);

    const fetchData = async () => {
        if (dataProp) return;
        setLoading(true);
        try {
            const response = await Axios.get(apiEndpoint, {
                params: {
                    per_page: dataPerPage ?? 10,
                    page,
                    isPagination,
                    sektor: showSektorFilter ? sektorFilter : undefined,
                },
            });
            setData(response.data.data.data);
            setTotalPages(response.data.data.last_page ?? 1);
            setTotalData(response.data.data.total);
            setFromPages(response.data.data.from ?? 0);
            setToPages(response.data.data.to ?? 0);
        } catch (error) {
            setData([]);
        } finally {
            setLoading(false);
        }
    };

    const truncateValue = (value: string, maxLength: number) => {
        return typeof value === "string" && value.length > maxLength
            ? `${value.substring(0, maxLength)} ...`
            : value;
    };

    const renderCurrency = (value: any) => {
        if (
            value === null ||
            value === undefined ||
            value === "" ||
            Number(value) === 0
        ) {
            return "";
        }
        return toCurrency(value);
    };

    const renderCurrencyOnly = (value: any) => {
        if (
            value === null ||
            value === undefined ||
            value === "" ||
            Number(value) === 0
        ) {
            return "";
        }
        return toCurrencyOnly(value);
    };

    // Pagination handler
    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setPage(newPage);
        }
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
                }}
            >
                <div className="table-container" style={{ flex: 1 }}>
                    <table
                        className={`table ${addClassTable}`}
                        style={addStyle}
                    >
                        <thead className="fs-9">
                            <tr>
                                {columns.map((col) => (
                                    <th
                                        key={col.header}
                                        className={"text-center align-middle"}
                                    >
                                        {col.header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody style={{ fontSize: "0.8rem" }}>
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
                            {!loading && data.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={columns.length}
                                        className="text-center align-middle"
                                        style={{
                                            height: "300px",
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
                                    <tr key={index}>
                                        {columns.map((col) => {
                                            let value = row[col.accessorKey];
                                            // Currency formatting
                                            if (
                                                toCurrencyColumn.includes(
                                                    col.accessorKey,
                                                )
                                            ) {
                                                value = renderCurrency(value);
                                            } else if (
                                                toCurrencyOnlyColumn.includes(
                                                    col.accessorKey,
                                                )
                                            ) {
                                                value =
                                                    renderCurrencyOnly(value);
                                            }
                                            // Truncate if needed
                                            const truncate =
                                                truncateColumns.find(
                                                    (tc) =>
                                                        tc.accessorKey ===
                                                        col.accessorKey,
                                                );
                                            if (truncate) {
                                                value = truncateValue(
                                                    value,
                                                    truncate.maxLength,
                                                );
                                            }
                                            return (
                                                <td
                                                    key={col.accessorKey}
                                                    className="text-center align-middle"
                                                >
                                                    {value}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                {/* Pagination */}
                {isPagination && (
                    <div style={{ marginTop: "auto" }}>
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

                                        if (endPage - startPage < 4) {
                                            startPage = Math.max(
                                                1,
                                                endPage - 4,
                                            );
                                        }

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
