import React, { useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import { YearList } from "@/Enums/YearList";
import {
    StatusList,
    StatusListNotifikasi,
    StatusMediaList,
} from "@/Enums/StatusList";
import InputForm from "../Forms/InputForms";
import FilterBox from "../Inputs/FilterBox";
import Table from "./Main/Table";
import Select from "react-dropdown-select";
import SelectBox from "../Inputs/SelectBox";
import { DokumenPenyalurList } from "@/Enums/DokumenPenyalurList";
import Swal from "sweetalert2";
import Axios from "axios";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { ModulList } from "@/Enums/ModulList";

interface TableProps {
    linkAdd: string;
    apiModalEndpoint?: string;
    linkDetail: string;
    columns: { header: string; accessorKey: string }[];
    apiEndpoint: string;
    showYearFilter?: boolean;
    showStatusFilter?: boolean;
    showButtonAdd?: boolean;
    showSearch?: boolean;
    showRangedDateFilter?: boolean;
    showModulFilter?: boolean;
    showAllLembagaFilter?: boolean;
    showStatusTerkiniFilter?: boolean;
    showStatusNotifikasiFilter?: boolean;
    showFilterMedia?: boolean;
    toCurrencyColumn?: string[];
    replaceBrower?: boolean;
    dateFormatColumn?: string[];
    yearFormatColumn?: string[];
    lembagaList?: [];
    addClassCard?: string;
    addClassTable?: string;
    isPagination?: boolean;
    showLembagaFilter?: boolean;
    modules?: string;
    modalHeader?: string;
    showExportButton?: boolean;
    truncateColumns?: { accessorKey: string; maxLength: number }[];
    centerTextColumns?: string[]; // New property for centering text in columns
    capitalizeColumns?: string[]; // New property for capitalizing text in columns
    snakeCaseColumns?: string[]; // Add new property
}

const TablePUMK = ({
    linkAdd,
    columns,
    apiEndpoint,
    apiModalEndpoint,
    linkDetail,
    showSearch = true,
    showYearFilter = true,
    showStatusFilter = true,
    showButtonAdd = true,
    showRangedDateFilter = false,
    showModulFilter = false,
    showLembagaFilter = false,
    showStatusTerkiniFilter = false,
    showAllLembagaFilter = false,
    showStatusNotifikasiFilter = false,
    showFilterMedia = false,
    toCurrencyColumn = [],
    dateFormatColumn = [],
    lembagaList = [],
    yearFormatColumn = [],
    addClassTable = "",
    isPagination = true,
    modules = "",
    modalHeader = "",
    showExportButton = false,
    truncateColumns = [],
    centerTextColumns = [], // Add default empty array
    capitalizeColumns = [], // Add default empty array
    snakeCaseColumns = [], // Add with default empty array
}: TableProps) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [yearFilter, setYearFilter] = useState<string | number>("");
    const [statusFilter, setStatusFilter] = useState<string | number>("");
    const [statusTerkiniFilter, setStatusTerkiniFilter] = useState<
        string | number
    >("");
    const [startDate, setStartDate] = useState<string | number>("");
    const [mediaFilter, setMediaFilter] = useState<string | number>("");
    const [endDate, setEndDate] = useState<string | number>("");
    const [sortColumn, setSortColumn] = useState<string | null>(null);
    const [sortOrder, setSortOrder] = useState(null);
    const [lembagaFilter, setLembagaFilter] = useState<any>([
        { value: "", label: "Semua Lembaga Penyalur" },
    ]);
    const [loading, setLoading] = useState(false);
    const allLembaga = [{ value: "", label: "Semua Lembaga Penyalur" }];
    const [modulFilter, setModulFilter] = useState<string | number>("");

    const handleExport = () => {
        setLoading(true); // Start loading

        Axios({
            url: `${EndPointRoutePumk.AuditTrailExport}`,
            method: "POST",
            data: {
                start_date: startDate,
                end_date: endDate,
                modul: modulFilter,
            },
            responseType: "blob", // Important for handling binary data
        })
            .then((response) => {
                // Create a link element, use it to download the file
                const url = window.URL.createObjectURL(
                    new Blob([response.data]),
                );
                const link = document.createElement("a");
                link.href = url;
                link.setAttribute("download", "data.xlsx"); // File name
                document.body.appendChild(link);
                link.click();
                link.remove();

                setLoading(false); // Stop loading
                Swal.fire({
                    title: "Berhasil!",
                    text: "Data berhasil di-export!",
                    icon: "success",
                    showConfirmButton: false,
                    allowEscapeKey: false,
                    allowOutsideClick: false,
                    timer: 3000, // Show alert for 1,5 seconds
                    timerProgressBar: true,
                });
            })
            .catch((error) => {
                console.error("Ada error saat download file!", error);
            });
    };

    return (
        <>
            {/* Filters */}
            <div className="search-container">
                <div className={`col-4 ${showSearch ? "search-bar fs-9" : ""}`}>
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
                                className="fs-9"
                                placeholder="Pencarian data ..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </>
                    )}
                </div>
                <div className="col-8 filter-options d-flex flex-row-reverse align-items-center">
                    {showButtonAdd && (
                        <Link href={linkAdd}>
                            <button
                                type="button"
                                className="btn btn-outline-primary-pumk fs-9"
                                style={{
                                    margin: "0.3em",
                                    borderRadius: "8px",
                                    fontSize: "14px",
                                    padding: "0.56em",
                                }}
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 18 18"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M9 0.875C7.39303 0.875 5.82214 1.35152 4.486 2.24431C3.14985 3.1371 2.10844 4.40605 1.49348 5.8907C0.87852 7.37535 0.717618 9.00901 1.03112 10.5851C1.34463 12.1612 2.11846 13.6089 3.25476 14.7452C4.39106 15.8815 5.8388 16.6554 7.4149 16.9689C8.99099 17.2824 10.6247 17.1215 12.1093 16.5065C13.594 15.8916 14.8629 14.8502 15.7557 13.514C16.6485 12.1779 17.125 10.607 17.125 9C17.1227 6.84581 16.266 4.78051 14.7427 3.25727C13.2195 1.73403 11.1542 0.877275 9 0.875ZM9 15.875C7.64026 15.875 6.31105 15.4718 5.18046 14.7164C4.04987 13.9609 3.16868 12.8872 2.64833 11.6309C2.12798 10.3747 1.99183 8.99237 2.2571 7.65875C2.52238 6.32513 3.17716 5.10013 4.13864 4.13864C5.10013 3.17716 6.32514 2.52237 7.65876 2.2571C8.99238 1.99183 10.3747 2.12798 11.631 2.64833C12.8872 3.16868 13.9609 4.04987 14.7164 5.18045C15.4718 6.31104 15.875 7.64025 15.875 9C15.8729 10.8227 15.1479 12.5702 13.8591 13.8591C12.5702 15.1479 10.8227 15.8729 9 15.875ZM12.75 9C12.75 9.16576 12.6842 9.32473 12.5669 9.44194C12.4497 9.55915 12.2908 9.625 12.125 9.625H9.625V12.125C9.625 12.2908 9.55916 12.4497 9.44195 12.5669C9.32474 12.6842 9.16576 12.75 9 12.75C8.83424 12.75 8.67527 12.6842 8.55806 12.5669C8.44085 12.4497 8.375 12.2908 8.375 12.125V9.625H5.875C5.70924 9.625 5.55027 9.55915 5.43306 9.44194C5.31585 9.32473 5.25 9.16576 5.25 9C5.25 8.83424 5.31585 8.67527 5.43306 8.55806C5.55027 8.44085 5.70924 8.375 5.875 8.375H8.375V5.875C8.375 5.70924 8.44085 5.55027 8.55806 5.43306C8.67527 5.31585 8.83424 5.25 9 5.25C9.16576 5.25 9.32474 5.31585 9.44195 5.43306C9.55916 5.55027 9.625 5.70924 9.625 5.875V8.375H12.125C12.2908 8.375 12.4497 8.44085 12.5669 8.55806C12.6842 8.67527 12.75 8.83424 12.75 9Z"
                                        fill="#016A4B"
                                    />
                                </svg>{" "}
                                Tambah Baru
                            </button>
                        </Link>
                    )}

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
                            <div className="d-flex flex-row-reverse align-items-end">
                                {showExportButton &&
                                    PermissionCheck([
                                        PermissionPUMK.pumkAuditTrailExport.toString(),
                                    ]) && (
                                        <button
                                            type="button"
                                            className={`btn btn-outline-primary-pumk fs-8`}
                                            style={{
                                                borderRadius: "8px",
                                                minWidth: "120px",
                                                minHeight: "40px",
                                                marginTop: "30px",
                                            }}
                                            onClick={() => handleExport()}
                                            disabled={loading}
                                        >
                                            <svg
                                                width="16"
                                                height="18"
                                                viewBox="0 0 16 18"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M8.32427 0.667969C8.71556 0.668064 9.09435 0.805831 9.39427 1.05714L9.5026 1.1563L13.1809 4.83464C13.4576 5.11132 13.6281 5.47653 13.6626 5.8663L13.6693 6.01297V9.0013H12.0026V7.33464H8.2526C7.94187 7.33462 7.64228 7.21887 7.41225 7.00995C7.18223 6.80104 7.03827 6.51394 7.00844 6.20464L7.0026 6.08464V2.33464H2.0026V15.668H7.0026V17.3346H2.0026C1.58212 17.3348 1.17713 17.176 0.868814 16.8901C0.560496 16.6041 0.37164 16.2123 0.340104 15.793L0.335938 15.668V2.33464C0.335805 1.91416 0.49461 1.50916 0.780518 1.20085C1.06643 0.892528 1.45831 0.703672 1.8776 0.672136L2.0026 0.667969H8.32427ZM12.5918 11.0555L14.9484 13.4121C15.1047 13.5684 15.1924 13.7803 15.1924 14.0013C15.1924 14.2223 15.1047 14.4342 14.9484 14.5905L12.5918 16.9471C12.5149 17.0267 12.4229 17.0902 12.3213 17.1339C12.2196 17.1776 12.1103 17.2005 11.9996 17.2015C11.889 17.2025 11.7792 17.1814 11.6768 17.1395C11.5744 17.0976 11.4814 17.0357 11.4031 16.9575C11.3249 16.8792 11.263 16.7862 11.2211 16.6838C11.1792 16.5813 11.1581 16.4716 11.1591 16.361C11.16 16.2503 11.183 16.141 11.2267 16.0393C11.2704 15.9376 11.3338 15.8457 11.4134 15.7688L12.3476 14.8346H8.66927C8.44826 14.8346 8.2363 14.7468 8.08002 14.5906C7.92373 14.4343 7.83594 14.2223 7.83594 14.0013C7.83594 13.7803 7.92373 13.5683 8.08002 13.412C8.2363 13.2558 8.44826 13.168 8.66927 13.168H12.3476L11.4134 12.2338C11.2571 12.0775 11.1692 11.8656 11.1691 11.6445C11.169 11.4235 11.2568 11.2114 11.413 11.0551C11.5693 10.8987 11.7813 10.8108 12.0023 10.8107C12.2234 10.8106 12.4354 10.8984 12.5918 11.0546V11.0555ZM8.66927 2.67964V5.66797H11.6576L8.66927 2.67964Z"
                                                    fill="#016A4B"
                                                />
                                            </svg>{" "}
                                            Export
                                        </button>
                                    )}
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
                                {showModulFilter && (
                                    <FilterBox
                                        items={ModulList}
                                        onChange={setModulFilter}
                                        defaultValue={modulFilter}
                                        placeholderOptions={"Modul"}
                                        selectAll={true}
                                        addStyle={{
                                            fontSize: "0.9rem",
                                            minWidth: "fit-content",
                                        }}
                                    />
                                )}
                            </div>
                        </>
                    )}

                    {showStatusTerkiniFilter && (
                        <FilterBox
                            items={DokumenPenyalurList}
                            onChange={setStatusTerkiniFilter}
                            defaultValue={statusTerkiniFilter}
                            placeholderOptions={"Status Terkini"}
                            selectAll={true}
                            addStyle={{
                                fontSize: "0.9rem",
                                minWidth: "fit-content",
                            }}
                        />
                    )}

                    {showLembagaFilter && (
                        <div className="mx-1">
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
                                className="px-2 text-primary-pumk"
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: "8px",
                                    fontSize: "0.9rem",
                                    borderColor: "var(--primary-pumk)",
                                }}
                            />
                        </div>
                    )}

                    {showStatusNotifikasiFilter && (
                        <FilterBox
                            items={StatusListNotifikasi}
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

                    {showFilterMedia && (
                        <FilterBox
                            items={StatusMediaList}
                            onChange={setMediaFilter}
                            defaultValue={mediaFilter}
                            placeholderOptions={"Media"}
                            selectAll={true}
                            addStyle={{
                                fontSize: "0.9rem",
                                minWidth: "fit-content",
                            }}
                        />
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="card card-border shadow mt-3">
                <Table
                    columns={columns}
                    apiEndpoint={apiEndpoint}
                    apiModalEndpoint={apiModalEndpoint}
                    linkDetail={linkDetail}
                    toCurrencyColumn={toCurrencyColumn}
                    dateFormatColumn={dateFormatColumn}
                    yearFormatColumn={yearFormatColumn}
                    addClassTable={addClassTable}
                    isPagination={isPagination}
                    searchTerm={searchTerm}
                    yearFilter={yearFilter}
                    statusFilter={statusFilter}
                    statusTerkiniFilter={statusTerkiniFilter}
                    statusFilterMedia={mediaFilter}
                    lembagaFilter={lembagaFilter[0]?.value}
                    startDate={startDate}
                    endDate={endDate}
                    modulFilter={modulFilter}
                    sorting={true}
                    sortColumn={sortColumn}
                    sortOrder={sortOrder}
                    setSortColumn={setSortColumn}
                    setSortOrder={setSortOrder}
                    showYearFilter={showYearFilter}
                    showStatusFilter={showStatusFilter}
                    showStatusNotifikasiFilter={showStatusNotifikasiFilter}
                    modules={modules}
                    modalHeader={modalHeader}
                    showStatusTerkiniFilter={showStatusTerkiniFilter}
                    showLembagaFilter={showLembagaFilter}
                    truncateColumns={truncateColumns}
                    centerTextColumns={centerTextColumns} // Pass the new property
                    capitalizeColumns={capitalizeColumns} // Pass the new property
                    snakeCaseColumns={snakeCaseColumns} // Pass the new property
                />
            </div>
        </>
    );
};

export default TablePUMK;
