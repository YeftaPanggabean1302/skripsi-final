import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import SelectBox from "../Inputs/SelectBox";
import Axios from "axios";
import { toCurrency } from "@/Utils/utils";

interface DataRow {
    [key: string]: any;
}

interface TableProps {
    linkAdd: string;
    columns: { key: string; label: string }[];
    apiEndpoint: string;
    linkDetail:string
    toCurrencyColumn?: string[];
    // data: DataRow[];
}

const yearList = [
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
];

const TablePUMK = ({ linkAdd, columns, apiEndpoint, linkDetail, toCurrencyColumn }: TableProps) => {
    const [data, setData] = useState<DataRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [perpage, setPerPage] = useState("");
    const [yearFilter, setYearFilter] = useState<string | number>("");
    const [paginationLinks, setPaginationLinks] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchData();
    }, [searchTerm, yearFilter,page]);

    const fetchData = async (url = apiEndpoint) => {
        setLoading(true);
        try {
            const response = await Axios.get(url, {
                params: {
                    search: searchTerm,
                    year: yearFilter,
                    page
                    // per_page:perpage
                },
            });
            console.log(response);
            setData(response.data.data.data); 
            setPaginationLinks(response.data.data.links); 
            setTotalPages(response.data.data.last_page);
        } catch (error) {
            console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (url: string | null) => {
        if (url) {
            fetchData(url);
        }
    };

    return (
        <>
            {/* Filters */}
            <div className="row">
                <div className="col-3">
                    <div className="input-group">
                        <input
                            type="text"
                            placeholder="Pencarian data ..."
                            className="form-control"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <div className="input-group-btn">
                            <button className="btn btn-primary" onClick={() => fetchData(apiEndpoint)}>
                                <i className="fa fa-search"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="col-9 d-flex flex-row-reverse">
                    <Link href={linkAdd}>
                        <button type="button" className="btn btn-primary">
                            <i className="fa fa-plus-circle"></i> Tambah Baru
                        </button>
                    </Link>
                    <div className="mr-3" style={{ width: "6em" }}>
                        <SelectBox
                            label=""
                            items={yearList}
                            onChange={setYearFilter}
                            defaultValue={yearFilter}
                            // placeholderOptions={"Filter"}
                        />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="row mt-3">
                <div className="col-12">
                    <div className="card">
                        <div className="card-body">
                            <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        {columns.map((col) => (
                                            // <th key={col.key}>{col.label}</th>
                                            <th
                                            key={col.key}
                                            className={
                                                col.key == "Action"
                                                    ? "text-center"
                                                    : ""
                                            }
                                        >
                                            {col.label}
                                        </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan={columns.length} className="text-center">
                                                Loading...
                                            </td>
                                        </tr>
                                    ) : data.length > 0 ? (
                                        data.map((row, index) => (
                                            <tr key={index}>
                                            {columns.map((col) => (
                                                <td
                                                    key={col.key}
                                                    className={
                                                        col.key ===
                                                        "id"
                                                            ? "text-center"
                                                            : ""
                                                    }
                                                >
                                                    {col.key ===
                                                    "id" ? (
                                                        <Link
                                                            href={`${linkDetail}/${
                                                                row[
                                                                    col
                                                                        .key
                                                                ]
                                                            }`}
                                                        >
                                                            <i className="fa fa-arrow-right"></i>
                                                        </Link>
                                                    ) : col.key ===
                                                      "status" ? (
                                                        <button
                                                            className={
                                                                row[
                                                                    col
                                                                        .key
                                                                ] ===
                                                                "selesai"
                                                                    ? "btn btn-success"
                                                                    : "btn btn-secondary"
                                                            }
                                                        >
                                                            {row[
                                                                col
                                                                    .key
                                                            ]
                                                                .charAt(0)
                                                                .toUpperCase() +
                                                                row[
                                                                    col
                                                                        .key
                                                                ].slice(1)}
                                                        </button>
                                                    ) : toCurrencyColumn?.includes(
                                                          col.key,
                                                      ) ? (
                                                        // If the column key is in `toCurrency` and the value is a number, format it
                                                        toCurrency(
                                                            row[
                                                                col
                                                                    .key
                                                            ],
                                                        )
                                                    ) : (
                                                        // Default case for any other column values
                                                        row[col.key]
                                                    )}
                                                </td>
                                            ))}
                                        </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={columns.length} className="text-center">
                                                No data available
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                            {/* Pagination */}
                            <div className="d-flex justify-content-between">
                                <span>{`Showing page ${page} of ${totalPages}`}</span>
                                <nav>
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
