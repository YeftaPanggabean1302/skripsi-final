import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import SelectBox from "../Inputs/SelectBox";
import Axios from "axios";

interface DataRow {
    [key: string]: any;
}

interface TableProps {
    linkAdd: string;
    columns: { key: string; label: string }[];
    apiEndpoint: string;
    // data: DataRow[];
}

const yearList = [
    { value: "2020", label: "2020" },
    { value: "2021", label: "2021" },
    { value: "2022", label: "2022" },
    { value: "2023", label: "2023" },
    { value: "2024", label: "2024" },
];

const TablePUMK = ({ linkAdd, columns, apiEndpoint }: TableProps) => {
    const [data, setData] = useState<DataRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [perpage, setPerPage] = useState("");
    const [yearFilter, setYearFilter] = useState("");
    const [paginationLinks, setPaginationLinks] = useState([]);

    useEffect(() => {
        fetchData();
    }, [searchTerm, yearFilter]);

    const fetchData = async (url = apiEndpoint) => {
        setLoading(true);
        try {
            const response = await Axios.get(url, {
                params: {
                    search: searchTerm,
                    year: yearFilter,
                    per_page:perpage
                },
            });
            console.log(response);
            setData(response.data.data.data); 
            setPaginationLinks(response.data.data.links); 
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
                            // onChange={(e) => {
                            //     setYearFilter(e.target.value);
                            //     fetchData(apiEndpoint);
                            // }}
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
                                            <th key={col.key}>{col.label}</th>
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
                                                    <td key={col.key}>{row[col.key]}</td>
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
                                <nav>
                                    <ul className="pagination">
                                        {paginationLinks.map((link, index) => (
                                            <li
                                                key={index}
                                                className={`page-item ${link.active ? "active" : ""} ${
                                                    link.url ? "" : "disabled"
                                                }`}
                                            >
                                                <button
                                                    className="page-link"
                                                    onClick={() => handlePageChange(link.url)}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            </li>
                                        ))}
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
