import React, { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/inertia-react";
import SelectBox from "../../Inputs/SelectBox";
// import SelectBox from "../Inputs/SelectBox";
import Axios from "axios";
import { toCurrency } from "@/Utils/utils";
import { YearList } from "@/Enums/YearList";
// import ModalBuktiBayar from "../../ModalAno/UploadModal";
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
    header,
}: TableProps) => {
    const [data, setData] = useState<DataRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [yearFilter, setYearFilter] = useState<string | number>("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    // const [modalVisible, setModalVisible] = useState(false);
    const [selectedRowId, setSelectedRowId] = useState(null);
    const [isModalOpen, setModalOpen] = useState(false);
    const [modalData, setModalData] = useState<DataRow[]>([]);

    const handleOpenModal = (id) => {
        setSelectedRowId(id);
        // setModalVisible(true);
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        // setModalVisible(false);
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

    const fetchModalData = async (id: number) => {
        setLoading(true);
        // try {
        //     const response = await Axios.get(`${EndPointRoutePumk.MitraBinaanListMitra}/${id}`);
        //     const rawData = response.data.data; // Raw modal data

        //     // Map sektor_penyaluran to the correct name
        //     console.log(sektorPenyalurList); // Debugging

        //     const mappedData = rawData.map((item: DataRow) => ({
        //         ...item,
        //         sektor_penyaluran: sektorPenyalurList.find(
        //             (sector) => parseInt(sector.id) === parseInt(item.id_sektor_penyaluran)
        //         )?.nama_sektor_penyaluran || "Unknown", // Default to "Unknown" if no match
        //     }));

        //     setModalData(mappedData); // Update state with mapped data
        //     setModalOpen(true);
        // } catch (error) {
        //     console.error("Error fetching modal data", error);
        // } finally {
        //     setLoading(false);
        // }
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
                    <div className="card">
                        <div className="card-body">
                            <table
                                className="table table-bordered"
                                style={{ tableLayout: "auto" }}
                            >
                                <thead>
                                    <tr>
                                        {columns.map((col) => (
                                            <th
                                                key={col.header}
                                                className={
                                                    col.header == "Action"
                                                        ? "text-center"
                                                        : ""
                                                }
                                            >
                                                {col.header === "Bunga x% (Rp)"
                                                    ? `Bunga ${header}% (Rp)`
                                                    : col.header}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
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
                                                            "id"
                                                                ? "text-center"
                                                                : ""
                                                        }
                                                    >
                                                        {col.accessorKey ===
                                                        "id" ? (
                                                            <>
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
                                                                    {/* <i className="fas fa-upload"></i>
                                                                    <img
                                                                        src="../../../Icons/uploadBuktiBayar"
                                                                        alt="icon"
                                                                        style={{ width: "16px", height: "16px" }}
                                                                    /> */}
                                                                </button>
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
                                                                    />
                                                                )}
                                                            </>
                                                        ) : col.accessorKey ===
                                                          "status" ? (
                                                            <button
                                                                className={
                                                                    row[
                                                                        col
                                                                            .accessorKey
                                                                    ] ===
                                                                        "selesai" ||
                                                                    row[
                                                                        col
                                                                            .accessorKey
                                                                    ] ===
                                                                        "tepat waktu"
                                                                        ? "btn btn-success"
                                                                        : row[
                                                                              col
                                                                                  .accessorKey
                                                                          ] ===
                                                                          "terlambat"
                                                                        ? "btn btn-danger"
                                                                        : "btn btn-secondary"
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
                                                            </button>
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
