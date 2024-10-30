import React, { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/inertia-react";
import SelectBox from "../Inputs/SelectBox";
import { HeaderProps } from "@/Modules/PUMK";
import Axios from "axios";

interface DataRow {
    [key: string]: any; // Adjust based on your data structure
}

interface TableProps {
    linkAdd: string;
    columns: HeaderProps[];
    apiEndpoint: string;
}

const yearList = [
    { value: "2022", label: "2022" },
    { value: "2023", label: "2023" },
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
];

const TablePUMK = ({ linkAdd, columns, apiEndpoint }: TableProps) => {
    return (
        <>
            {/* Filters */}
            <div className="row">
                <div className="col-3">
                    <div className="input-group">
                        <input
                            type="text"
                            id="input1-group2"
                            name="input1-group2"
                            placeholder="Pencarian data ..."
                            className="form-control"
                        />
                        <div className="input-group-btn">
                            <button className="btn btn-primary">
                                <i className="fa fa-search"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="col-9 d-flex flex-row-reverse">
                    <Link href={` ${linkAdd} `}>
                        <button type="button" className="btn btn-primary">
                            <i className="fa fa-dot-circle-o"></i> Tambah Baru
                        </button>
                    </Link>
                    <div className="mr-3" style={{ width: "6em" }}>
                        <SelectBox label="" items={yearList} />
                    </div>
                </div>
            </div>

            {/* Table goses here */}
            <div className="row mt-3">
                <div className="col-12">
                    <div className="card">
                        <div className="card-body">
                            <table></table>
                            <div className="col-12 d-flex flex-row-reverse">
                                <nav aria-label="Page navigation example">
                                    <ul className="pagination">
                                        <li className="page-item disabled">
                                            <a className="page-link" href="#">
                                                Previous
                                            </a>
                                        </li>
                                        <li className="page-item">
                                            <a className="page-link" href="#">
                                                1
                                            </a>
                                        </li>
                                        <li className="page-item">
                                            <a className="page-link" href="#">
                                                2
                                            </a>
                                        </li>
                                        <li className="page-item">
                                            <a className="page-link" href="#">
                                                3
                                            </a>
                                        </li>
                                        <li className="page-item">
                                            <a className="page-link" href="#">
                                                Next
                                            </a>
                                        </li>
                                    </ul>
                                </nav>
                                <div>tes</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TablePUMK;
