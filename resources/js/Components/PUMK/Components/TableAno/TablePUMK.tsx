import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import SelectBox from "../Inputs/SelectBox";
import Axios from "axios";
import { dateFormat, toCurrency } from "@/Utils/utils";
import { YearList } from "@/Enums/YearList";
import ModalTable from "../ModalAno/Modal";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { DataPerPage } from "@/Enums/DataPerPage";
import { StatusList } from "@/Enums/StatusList";
import Select from "react-dropdown-select";
import { DokumenPenyalurList } from "@/Enums/DokumenPenyalurList";

interface DataRow {
    id: number;
    nama_mitra_binaan: string;
    nik: string;
    alamat_mitra_binaan: string;
    nomor_telepon: string;
    jenis_usaha: string;
    id_sektor_penyaluran: string;
    sektor_penyaluran: string;
    jumlah_pembiayaan: string;
    // id_lembaga_penyalur_details?:number
}

interface TableProps {
    linkAdd: string;
    columns: { key: string; label: string }[];
    apiEndpoint: string;
    linkDetail: string;
    linkMitra?: string;
    toCurrencyColumn?: string[];
    showYearFilter?: boolean;
    showStatusFilter?: boolean;
    showLembagaFilter?: boolean;
    showStatusTerkiniFilter?: boolean;
    showAllYearFilter?: boolean;
    showAllStatusFilter?: boolean;
    showAllLembagaFilter?: boolean;
    lembagaList?: [];
    showButtonAdd?: boolean;
    showSearch?: boolean;
    // data: DataRow[];
    dateFormatColumn?: string[];
    yearFormatColumn?: string[];
}

const yearList = [
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
];

const TablePUMK = ({
    linkAdd,
    columns,
    apiEndpoint,
    linkDetail,
    linkMitra,
    toCurrencyColumn = [],
    showSearch = true,
    showYearFilter = true,
    showStatusFilter = true,
    showLembagaFilter = false,
    showStatusTerkiniFilter = false,
    showAllYearFilter = false,
    showAllStatusFilter = false,
    showAllLembagaFilter = false,
    lembagaList = [],
    showButtonAdd = true,
    dateFormatColumn = [],
    yearFormatColumn = [],
}: TableProps) => {
    const [data, setData] = useState<DataRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [perpage, setPerPage] = useState("");
    const [yearFilter, setYearFilter] = useState<string | number>("");
    const [statusFilter, setStatusFilter] = useState<string | number>("");
    const [lembagaFilter, setLembagaFilter] = useState<any>([]);
    const [statusTerkiniFilter, setStatusTerkiniFilter] = useState<
        string | number
    >("");
    const [paginationLinks, setPaginationLinks] = useState([]);
    const [dataPerPage, setDataPerPage] = useState<string | number>("10");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isModalOpen, setModalOpen] = useState(false);
    const [modalData, setModalData] = useState<DataRow[]>([]);
    const [sektorPenyalurList, setSektorPenyalurList] = useState<
        { id: string; nama_sektor_penyaluran: string }[]
    >([]);
    const allYear = [{ value: "", label: "Semua Tahun" }];
    const allStatus = [{ value: "", label: "Semua Status" }];
    const allLembaga = [{ value: "", label: "Semua Lembaga Penyalur" }];

    useEffect(() => {
        fetchData();
    }, [
        searchTerm,
        yearFilter,
        page,
        dataPerPage,
        statusFilter,
        statusTerkiniFilter,
        lembagaFilter,
    ]);

    useEffect(() => {
        setPage(1);
    }, [
        searchTerm,
        yearFilter,
        statusFilter,
        statusTerkiniFilter,
        lembagaFilter,
        dataPerPage,
    ]);

    const fetchData = async (url = apiEndpoint) => {
        setLoading(true);
        try {
            const response = await Axios.get(url, {
                params: {
                    search: searchTerm,
                    year: showYearFilter ? yearFilter : undefined,
                    status: showStatusFilter ? statusFilter : undefined,
                    status_terkini: showStatusTerkiniFilter
                        ? statusTerkiniFilter
                        : undefined,
                    lembaga: showLembagaFilter
                        ? lembagaFilter[0]?.value ?? undefined
                        : undefined,
                    per_page: dataPerPage ?? 10,
                    page,
                    // per_page:perpage
                },
            });
            console.log(response.data.data.data, response);
            setData(response.data.data.data);
            setPaginationLinks(response.data.data.links);
            setTotalPages(response.data.data.last_page);
        } catch (error) {
            console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    // const fetchModalData = async (id: number) => {
    //     setLoading(true);
    //     try {
    //         const response = await Axios.get(`${EndPointRoutePumk.MitraBinaanListMitra}/${id}`);
    //         setModalData(response.data.data); // Adjust based on your API structure
    //         setModalOpen(true);
    //     } catch (error) {
    //         console.error("Error fetching modal data", error);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    const fetchModalData = async (id: number) => {
        setLoading(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.MitraBinaanListMitra}/${id}`,
            );
            const rawData = response.data.data; // Raw modal data

            // Map sektor_penyaluran to the correct name
            console.log(sektorPenyalurList); // Debugging

            const mappedData = rawData.map((item: DataRow) => ({
                ...item,
                sektor_penyaluran:
                    sektorPenyalurList.find(
                        (sector) =>
                            parseInt(sector.id) ===
                            parseInt(item.id_sektor_penyaluran),
                    )?.nama_sektor_penyaluran || "Unknown", // Default to "Unknown" if no match
            }));

            setModalData(mappedData); // Update state with mapped data
            setModalOpen(true);
        } catch (error) {
            console.error("Error fetching modal data", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchSektorPenyalurList = async () => {
        try {
            const response = await Axios.get(
                EndPointRoutePumk.SektorPenyalurList,
            ); // Update with your endpoint
            console.log(response);
            setSektorPenyalurList(response.data.data.data); // Adjust based on your API structure
        } catch (error) {
            console.error("Error fetching sektor penyalur list", error);
        }
    };

    useEffect(() => {
        fetchSektorPenyalurList();
    }, [modalData]);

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
                        <div className="mr-3" style={{ width: "auto" }}>
                            <SelectBox
                                items={YearList}
                                onChange={setYearFilter}
                                defaultValue={yearFilter}
                                placeholderOptions={"Semua Tahun"}
                                selectAll={true}
                                addStyle={{
                                    fontSize: "0.9rem",
                                    minWidth: "fit-content",
                                }}
                            />
                        </div>
                    )}

                    {showStatusFilter && (
                        <div className="mr-3" style={{ width: "auto" }}>
                            <SelectBox
                                items={StatusList}
                                onChange={setStatusFilter}
                                defaultValue={statusFilter}
                                placeholderOptions={"Semua Status"}
                                selectAll={true}
                                addStyle={{
                                    fontSize: "0.9rem",
                                    minWidth: "fit-content",
                                }}
                            />
                        </div>
                    )}

                    {showStatusTerkiniFilter && (
                        <div className="mr-3" style={{ width: "auto" }}>
                            <SelectBox
                                items={DokumenPenyalurList}
                                onChange={setStatusTerkiniFilter}
                                defaultValue={statusTerkiniFilter}
                                placeholderOptions={"Semua Status Terkini"}
                                selectAll={true}
                                addStyle={{
                                    fontSize: "0.9rem",
                                    minWidth: "fit-content",
                                }}
                            />
                        </div>
                    )}

                    {showLembagaFilter && (
                        <div className="mr-3">
                            <Select
                                multi={false}
                                placeholder="Semua Lembaga Penyalur"
                                values={lembagaFilter}
                                onChange={setLembagaFilter}
                                options={
                                    showAllLembagaFilter
                                        ? allLembaga.concat(lembagaList)
                                        : lembagaList
                                }
                                loading={loading}
                                clearOnBlur={true}
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: "#FFFFFF",
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="row mt-3">
                <div className="col-12">
                    <div className="card p-3">
                        <div className="card-body">
                            <div className="d-flex align-items-center align-self-center py-2">
                                <span
                                    className="pr-2"
                                    style={{ fontSize: "0.8rem" }}
                                >
                                    Show
                                </span>
                                <span>
                                    <SelectBox
                                        items={DataPerPage}
                                        onChange={setDataPerPage}
                                        defaultValue={dataPerPage}
                                        placeholderOptions={""}
                                        showPlaceHolder={false}
                                    />
                                </span>
                                <span
                                    className="pl-2"
                                    style={{ fontSize: "0.8rem" }}
                                >
                                    Entries
                                </span>
                            </div>

                            <table className="table table-hover table-fixed shadow">
                                <thead
                                    style={{
                                        fontSize: "0.9rem",
                                    }}
                                    className="table-secondary"
                                >
                                    <tr>
                                        {columns.map((col) => (
                                            // <th key={col.key}>{col.label}</th>
                                            <th
                                                key={col.key}
                                                className={
                                                    "text-center align-middle"
                                                }
                                            >
                                                {col.label}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody
                                    style={{
                                        fontSize: "0.8rem",
                                    }}
                                >
                                    {loading ? (
                                        <tr>
                                            <td
                                                colSpan={columns.length}
                                                className="text-center"
                                            >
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
                                                            col.key === "id" ||
                                                            col.key ===
                                                                "status" ||
                                                            col.key === "no" ||
                                                            col.key ===
                                                                "list_mitra_binaan" ||
                                                            yearFormatColumn.includes(
                                                                col.key,
                                                            ) ||
                                                            dateFormatColumn.includes(
                                                                col.key,
                                                            )
                                                                ? "text-center align-middle"
                                                                : toCurrencyColumn.includes(
                                                                      col.key,
                                                                  )
                                                                ? "text-right align-middle"
                                                                : "align-middle"
                                                        }
                                                    >
                                                        {col.key ===
                                                        "list_mitra_binaan" ? (
                                                            <>
                                                                {/* <button
                                                                className="btn btn-primary"
                                                                onClick={() => setModalOpen(true)}
                                                            >
                                                                Lihat List Mitra Binaan
                                                            </button>
                                                                <ModalTable
                                                                title="List Mitra Binaan"
                                                                isOpen={isModalOpen}
                                                                onClose={() => setModalOpen(false)}
                                                                data={sampleData}
                                                            /> */}
                                                                <button
                                                                    className="btn btn-sm btn-primary"
                                                                    onClick={() =>
                                                                        fetchModalData(
                                                                            row.id,
                                                                        )
                                                                    }
                                                                >
                                                                    Lihat List
                                                                    Mitra Binaan
                                                                </button>
                                                                <ModalTable
                                                                    title="List Mitra Binaan"
                                                                    isOpen={
                                                                        isModalOpen
                                                                    }
                                                                    onClose={() =>
                                                                        setModalOpen(
                                                                            false,
                                                                        )
                                                                    }
                                                                    data={
                                                                        modalData
                                                                    }
                                                                />
                                                            </>
                                                        ) : col.key === "id" ? (
                                                            <Link
                                                                href={`${linkDetail}/${
                                                                    row[col.key]
                                                                }`}
                                                            >
                                                                <i className="fa fa-arrow-right"></i>
                                                            </Link>
                                                        ) : col.key ===
                                                          "status" ? (
                                                            <div
                                                                className={
                                                                    row[
                                                                        col.key
                                                                    ] ===
                                                                    "selesai"
                                                                        ? "badge badge-success p-2"
                                                                        : "badge badge-secondary p-2"
                                                                }
                                                            >
                                                                {row[col.key]
                                                                    .charAt(0)
                                                                    .toUpperCase() +
                                                                    row[
                                                                        col.key
                                                                    ].slice(1)}
                                                            </div>
                                                        ) : toCurrencyColumn?.includes(
                                                              col.key,
                                                          ) ? (
                                                            // If the column key is in `toCurrency` and the value is a number, format it
                                                            toCurrency(
                                                                row[col.key],
                                                            )
                                                        ) : dateFormatColumn.includes(
                                                              col.key,
                                                          ) ? (
                                                            dateFormat(
                                                                row[col.key],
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
                                            <td
                                                colSpan={columns.length}
                                                className="text-center"
                                            >
                                                No data available
                                            </td>
                                        </tr>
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
