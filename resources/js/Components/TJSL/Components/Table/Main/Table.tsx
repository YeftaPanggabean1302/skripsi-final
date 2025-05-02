import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import Axios from "axios";
import { dateFormat, toCurrency, toCurrencyOnly } from "@/Utils/utils";
import SelectBox from "../../Inputs/SelectBox";
import { DataPerPage } from "@/Enums/DataPerPage";
import Modal from "../../Modal/Modal";
import { TableListMitraBinaan } from "@/Modules/PUMK";
import PaymentProof from "../../Modal/PaymentProof";
import EllipsisIcon from "@/Components/PUMK/Icons/ellipsis";
import ApproveIcon from "@/Components/PUMK/Icons/approve";
import RejectIcon from "@/Components/PUMK/Icons/reject";
import Swal from "sweetalert2";
import { Inertia } from "@inertiajs/inertia";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import UploadIcon from "@/Components/PUMK/Icons/upload";
import DeleteIcon from "@/Components/PUMK/Icons/delete";
import InputForm from "../../Forms/InputForms";
import FileInputForms from "../../Forms/FileInputForms";
import { SubmitButton } from "../../Buttons/SubmitButton";
import { EndpointRoute } from "@/Enums/Route";
import TextAreaForm from "../../Forms/TextAreaForm";
import { SubmitRejectButton } from "../../Buttons/SubmitRejectButton";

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
    statusTerkiniFilter,
    statusFilterMedia,
    lembagaFilter,
    startDate,
    endDate,
    modulFilter,
    sortColumn,
    sortOrder,
    setSortColumn,
    setSortOrder,
    showYearFilter,
    showStatusFilter,
    showStatusTerkiniFilter,
    showStatusNotifikasiFilter,
    showLembagaFilter,
    showEntries = true,
    addStyle = {},
    modules = "",
    modalHeader = "List",
    truncateColumns = [],
    centerTextColumns = [], // Add default empty array
    capitalizeColumns = [], // Add default empty array
    snakeCaseColumns = [], // Add default empty array for snake case columns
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
        statusTerkiniFilter,
        statusFilterMedia,
        lembagaFilter,
        startDate,
        endDate,
        modulFilter,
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
        statusTerkiniFilter,
        lembagaFilter,
        startDate,
        endDate,
        modulFilter,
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
                    status:
                        showStatusFilter || showStatusNotifikasiFilter
                            ? statusFilter
                            : undefined,
                    status_terkini: showStatusTerkiniFilter
                        ? statusTerkiniFilter
                        : undefined,
                    lembaga: showLembagaFilter
                        ? lembagaFilter ?? undefined
                        : undefined,
                    status_media: statusFilterMedia ?? undefined,
                    per_page: dataPerPage ?? 10,
                    start_date: startDate ? startDate : null,
                    end_date: endDate ? endDate : null,
                    modul: modulFilter ? modulFilter : null,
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

    // New function to format snake_case strings
    const formatSnakeCase = (text: string) => {
        if (!text) return "";

        return text
            .split("_")
            .map((word) => capitalizeFirstLetter(word))
            .join(" ");
    };

    const handleApproval = async (
        e: React.MouseEvent<HTMLElement, MouseEvent>,
        id,
        status,
    ) => {
        e.preventDefault();
        let swalOptions = {};
        if (status === "Disetujui") {
            swalOptions = {
                title: "Apakah Anda Yakin Untuk Setujui Dokumen ini?",
                imageUrl: "/images/alert/alert-cancel.svg", // Replace with your image URL
                imageWidth: 250,
                imageHeight: 250,
                imageAlt: "Custom Image",
                showCancelButton: true,
                confirmButtonColor: "#0096F2",
                cancelButtonColor: "#E7242A",
                confirmButtonText: "Ya, Setuju",
                cancelButtonText: "Batal",
                reverseButtons: true,
                customClass: {
                    confirmButton: "border-radius-pumk fs-8",
                    cancelButton: "border-radius-pumk fs-8",
                    title: "fw-bolder fs-5",
                    inputLabel: "text-primary-pumk label-required",
                },
            };
        } else if (status === "Ditolak") {
            swalOptions = {
                title: "Beri alasan penolakan dokumen",
                input: "textarea",
                inputLabel: "Alasan",
                inputPlaceholder: "Masukan alasan penolakan",
                inputAttributes: {
                    required: "true",
                    maxlength: 150,
                },
                inputValidator: (value) => {
                    return !value && "Alasan harus diisi terlebih dahulu";
                },
                showCancelButton: true,
                confirmButtonColor: "#016A4B",
                cancelButtonColor: "#E7242A",
                confirmButtonText: "Kirim",
                cancelButtonText: "Batal",
                reverseButtons: true,
                customClass: {
                    confirmButton: "border-radius-pumk fs-8",
                    cancelButton: "border-radius-pumk fs-8",
                    title: "fw-bolder fs-5",
                    inputLabel: "text-primary-pumk label-required",
                    validationMessage: "text-left",
                    actions: "text-right",
                },
            };
        }

        Swal.fire(swalOptions).then((result) => {
            if (result.isConfirmed) {
                Inertia.post(
                    `${EndPointRoutePumk.CovenantReminderApproval}/${id}`,
                    {
                        id: id,
                        status: status,
                        remarks: result.value,
                    },
                    {
                        onSuccess: (response) => {
                            fetchData();
                        },
                    },
                );
            }
        });
    };

    const handleModalUpload = async (title, dokumenId) => {
        const today = new Date();
        const day = String(today.getDate()).padStart(2, "0");
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const year = today.getFullYear();

        const formattedToday = `${day}-${month}-${year}`;
        setUploadDate(formattedToday);
        setUploadModalTitle(title);
        setDokumenId(dokumenId);
        setModalUploadOpen(true);

        setFormState((prevState) => ({
            ...prevState,
            covenant_dokumen_id: dokumenId,
            tanggal_pemenuhan: formattedToday,
        }));
    };

    const [formState, setFormState] = useState<FormState>({
        tanggal_pemenuhan: "",
        upload_file: null,
        covenant_dokumen_id: "",
    });

    const handleModalReject = async (covenantDetailId) => {
        setDokumenId(covenantDetailId);
        setModalRejectOpen(true);
        setFormRejectState((prevState) => ({
            ...prevState,
            alasan: "",
        }));
    };

    const [formRejectState, setFormRejectState] = useState<FormRejectState>({
        alasan: "",
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const setFieldRejectError = (field: string, message: string) => {
        setRejectErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file: selectedFiles,
        }));
    };

    const handleRejectChange = (key: keyof FormRejectState) => (value: any) => {
        setFormRejectState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleDeleteReminder = async (dokumenId) => {
        const result = await Swal.fire({
            title: "Apakah Anda Yakin Untuk Menghapus Data Ini?",
            imageUrl: "/images/alert/alert-delete.svg",
            imageWidth: 195,
            imageHeight: 195,
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Ya, Hapus!",
            cancelButtonText: "Batal",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-pumk fs-8",
                cancelButton: "border-radius-pumk fs-8",
                title: "fw-bolder fs-5",
            },
        });

        if (result.isConfirmed) {
            if (result.isConfirmed) {
                try {
                    await Axios.post(
                        `${EndPointRoutePumk.CovenantReminderDelete}/${dokumenId}`,
                    );
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your item has been deleted.",
                        icon: "success",
                        showConfirmButton: false,
                        allowEscapeKey: false,
                        allowOutsideClick: false,
                        timer: 3000, // Show alert for 3 seconds
                        timerProgressBar: true,
                    });
                    fetchData();
                } catch (error: any) {
                    let messages = error.response.data?.messages ?? "";

                    if (error.response && error.response.status === 419) {
                        // Handle the session expired case here (e.g., redirect to login)
                        Swal.fire({
                            title: "Warning!",
                            text: "Session has been expired!",
                            icon: "warning",
                            showConfirmButton: false,
                            allowEscapeKey: false,
                            allowOutsideClick: false,
                            timer: 3000, // Show alert for 1,5 seconds
                            timerProgressBar: true,
                        }).then(() => {
                            Inertia.post(EndpointRoute.Logout); // Logout
                        });
                    }

                    Swal.fire("Error!", messages, "error");
                }
            }
        }
    };

    const truncateValue = (value: string, maxLength: number) => {
        return typeof value === "string" && value.length > maxLength
            ? `${value.substring(0, maxLength)} ...`
            : value;
    };

    return (
        <>
            {/* Table Section */}
            <div className="table-container">
                <table className={`table ${addClassTable}`} style={addStyle}>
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
                                    onClick={() => handleSort(col.accessorKey)}
                                >
                                    <div className="d-flex justify-content-center align-items-center">
                                        <span>
                                            {col.header == "Action"
                                                ? "Aksi"
                                                : col.header}
                                        </span>
                                        {col.header != "Action" && sorting && (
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
                    <tbody
                        style={{
                            fontSize: "0.8rem",
                        }}
                    >
                        {loading && (
                            <tr style={{ height: "500px" }}>
                                {" "}
                                {/* Set a fixed height for the row to provide vertical space */}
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
                            <>
                                <tr>
                                    <td
                                        colSpan={columns.length}
                                        className="text-center"
                                    >
                                        {/* <Nodata /> */}
                                    </td>
                                </tr>
                                <tr>
                                    <td
                                        className="text-center"
                                        colSpan={columns.length}
                                        style={{
                                            borderStyle: "none",
                                            fontSize: "1.3rem",
                                            fontWeight: "bold",
                                        }}
                                    >
                                        Data Tidak Ditemukan
                                    </td>
                                </tr>
                            </>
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
                                        const truncateConfig =
                                            truncateColumns.find(
                                                (tc) =>
                                                    tc.accessorKey ===
                                                    col.accessorKey,
                                            );
                                        const value = row[col.accessorKey];
                                        let displayValue = truncateConfig
                                            ? truncateValue(
                                                  value,
                                                  truncateConfig.maxLength,
                                              )
                                            : value;

                                        // Apply capitalization if needed
                                        if (
                                            capitalizeColumns.includes(
                                                col.accessorKey,
                                            ) &&
                                            typeof displayValue === "string"
                                        ) {
                                            displayValue =
                                                capitalizeFirstLetter(
                                                    displayValue,
                                                );
                                        }

                                        // Apply snake_case formatting if configured for this column
                                        if (
                                            snakeCaseColumns.includes(
                                                col.accessorKey,
                                            ) &&
                                            typeof displayValue === "string"
                                        ) {
                                            displayValue =
                                                formatSnakeCase(displayValue);
                                        }

                                        return (
                                            <td
                                                key={col.accessorKey}
                                                className={
                                                    col.accessorKey === "id" ||
                                                    col.accessorKey ===
                                                        "status" ||
                                                    col.accessorKey ===
                                                        "request_status" ||
                                                    yearFormatColumn.includes(
                                                        col.accessorKey,
                                                    ) ||
                                                    dateFormatColumn.includes(
                                                        col.accessorKey,
                                                    ) ||
                                                    centerTextColumns.includes(
                                                        col.accessorKey,
                                                    ) // Add centering check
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
                                                {modules ===
                                                    "kartu_angsuran_jadwal" &&
                                                col.accessorKey === "id" ? (
                                                    <button
                                                        className="btn btn-light"
                                                        onClick={() => {
                                                            setModalOpen(true);
                                                            setAngsuranDetail({
                                                                id_jadwal_angsuran:
                                                                    row.id,
                                                                tanggal_bayar:
                                                                    row.tanggal_bayar,
                                                                upload_bukti_bayar:
                                                                    row.upload_bukti_bayar,
                                                                id_kartu_angsuran:
                                                                    row.id_kartu_angsuran,
                                                            });
                                                        }}
                                                    >
                                                        <i className="fa fa-arrow-right"></i>
                                                    </button>
                                                ) : col.accessorKey ===
                                                  "list_mitra_binaan" ? (
                                                    <button
                                                        className="btn btn-outline-primary-pumk active"
                                                        style={{
                                                            borderRadius: "8px",
                                                            fontSize: "14px",
                                                            fontWeight: "100",
                                                        }}
                                                        onClick={() => {
                                                            setModalOpen(true);
                                                            setModalId(row.id);
                                                        }}
                                                    >
                                                        Lihat List Mitra Binaan
                                                    </button>
                                                ) : (modules === "" ||
                                                      modules ===
                                                          "mitra_binaan") &&
                                                  col.accessorKey === "id" ? (
                                                    <Link
                                                        href={`${linkDetail}/${
                                                            row[col.accessorKey]
                                                        }`}
                                                    >
                                                        <i
                                                            className="fa fa-arrow-right"
                                                            style={{
                                                                color: "var(--primary-pumk)",
                                                            }}
                                                        ></i>
                                                    </Link>
                                                ) : modules ===
                                                      "covenant_reminder" &&
                                                  col.accessorKey === "id" &&
                                                  [
                                                      "Terpenuhi",
                                                      "Ditolak",
                                                      "Belum Jatuh Tempo",
                                                      "Jatuh Tempo",
                                                  ].includes(
                                                      row["request_status"],
                                                  ) &&
                                                  PermissionCheck([
                                                      PermissionPUMK.pumkCovenantApprove.toString(),
                                                  ]) ? (
                                                    <div></div>
                                                ) : modules ===
                                                      "covenant_reminder" &&
                                                  col.accessorKey === "id" &&
                                                  [
                                                      "Ditolak",
                                                      "Belum Jatuh Tempo",
                                                      "Jatuh Tempo",
                                                  ].includes(
                                                      row["request_status"],
                                                  ) &&
                                                  !PermissionCheck([
                                                      PermissionPUMK.pumkCovenantApprove.toString(),
                                                  ]) ? (
                                                    <div className="dropdown dropright">
                                                        <button
                                                            type="button"
                                                            className="btn bg-transparent"
                                                            data-toggle="dropdown"
                                                            aria-expanded="false"
                                                            data-boundary="window"
                                                        >
                                                            <EllipsisIcon />
                                                        </button>
                                                        <div className="dropdown-menu rounded-lg">
                                                            <button
                                                                type="button"
                                                                className="dropdown-item cursor-pointer"
                                                                onClick={() =>
                                                                    handleModalUpload(
                                                                        row[
                                                                            "nama_dokumen"
                                                                        ],
                                                                        row[
                                                                            "id"
                                                                        ],
                                                                    )
                                                                }
                                                            >
                                                                <UploadIcon />
                                                                <span className="ml-2">
                                                                    Upload
                                                                </span>
                                                            </button>
                                                            {row["dokumen"] ===
                                                                "-" && (
                                                                <>
                                                                    <div className="dropdown-divider"></div>
                                                                    <button
                                                                        type="button"
                                                                        className="dropdown-item cursor-pointer"
                                                                        onClick={() =>
                                                                            handleDeleteReminder(
                                                                                row[
                                                                                    "id"
                                                                                ],
                                                                            )
                                                                        }
                                                                    >
                                                                        <DeleteIcon />
                                                                        <span className="ml-2">
                                                                            Hapus
                                                                        </span>
                                                                    </button>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                ) : modules ===
                                                      "covenant_reminder" &&
                                                  col.accessorKey === "id" &&
                                                  row["request_status"] ===
                                                      "Menunggu Persetujuan" &&
                                                  PermissionCheck([
                                                      PermissionPUMK.pumkCovenantApprove.toString(),
                                                  ]) ? (
                                                    <div className="dropdown dropright">
                                                        <button
                                                            type="button"
                                                            className="btn bg-transparent"
                                                            data-toggle="dropdown"
                                                            aria-expanded="false"
                                                            data-boundary="window"
                                                        >
                                                            <EllipsisIcon />
                                                        </button>
                                                        <div className="dropdown-menu rounded-lg">
                                                            <button
                                                                type="button"
                                                                className="dropdown-item cursor-pointer"
                                                                onClick={(e) =>
                                                                    handleApproval(
                                                                        e,
                                                                        row[
                                                                            col
                                                                                .accessorKey
                                                                        ],
                                                                        "Disetujui",
                                                                    )
                                                                }
                                                            >
                                                                <ApproveIcon />
                                                                <span className="ml-2">
                                                                    Setuju
                                                                </span>
                                                            </button>
                                                            <div className="dropdown-divider"></div>
                                                            <button
                                                                type="button"
                                                                className="dropdown-item cursor-pointer"
                                                                onClick={() =>
                                                                    handleModalReject(
                                                                        row[
                                                                            "id"
                                                                        ],
                                                                    )
                                                                }
                                                                /* onClick={(e) =>
                                                                    handleApproval(
                                                                        e,
                                                                        row[
                                                                            col
                                                                                .accessorKey
                                                                        ],
                                                                        "Ditolak",
                                                                    )
                                                                } */
                                                            >
                                                                <RejectIcon />
                                                                <span className="ml-2">
                                                                    Tolak
                                                                </span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : modules ===
                                                      "covenant_reminder" &&
                                                  col.accessorKey === "id" &&
                                                  [
                                                      "Menunggu Persetujuan",
                                                      "Terpenuhi",
                                                  ].includes(
                                                      row["request_status"],
                                                  ) &&
                                                  !PermissionCheck([
                                                      PermissionPUMK.pumkCovenantApprove.toString(),
                                                  ]) ? (
                                                    <div></div>
                                                ) : modules ===
                                                      "covenant_reminder" &&
                                                  col.accessorKey ===
                                                      "dokumen" &&
                                                  [
                                                      "Menunggu Persetujuan",
                                                      "Terpenuhi",
                                                      "Ditolak",
                                                  ].includes(
                                                      row["request_status"],
                                                  ) ? (
                                                    <a
                                                        href={`/storage/uploads/covenant_pumk/${
                                                            row[col.accessorKey]
                                                        }`}
                                                        target="_blank"
                                                        className="text-underline text-dark"
                                                    >
                                                        {row[col.accessorKey]}
                                                    </a>
                                                ) : col.accessorKey ===
                                                  "status" ? (
                                                    <div
                                                        className={
                                                            [
                                                                "selesai",
                                                                "tepat waktu",
                                                                "active",
                                                            ].includes(
                                                                row[
                                                                    col
                                                                        .accessorKey
                                                                ],
                                                            )
                                                                ? "badge badge-success-pumk"
                                                                : [
                                                                      "terlambat",
                                                                      "inactive",
                                                                  ].includes(
                                                                      row[
                                                                          col
                                                                              .accessorKey
                                                                      ],
                                                                  )
                                                                ? "badge badge-danger-pumk"
                                                                : [
                                                                      "jatuh tempo",
                                                                  ].includes(
                                                                      row[
                                                                          col
                                                                              .accessorKey
                                                                      ],
                                                                  )
                                                                ? "badge badge-info-pumk"
                                                                : "badge badge-secondary-pumk"
                                                        }
                                                    >
                                                        {capitalizeFirstLetter(
                                                            row[
                                                                col.accessorKey
                                                            ] === "active"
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
                                                                ? "badge badge-success-pumk"
                                                                : [
                                                                      "Ditolak",
                                                                  ].includes(
                                                                      row[
                                                                          col
                                                                              .accessorKey
                                                                      ],
                                                                  )
                                                                ? "badge badge-danger-pumk"
                                                                : [
                                                                      "Belum Jatuh Tempo",
                                                                  ].includes(
                                                                      row[
                                                                          col
                                                                              .accessorKey
                                                                      ],
                                                                  )
                                                                ? "badge badge-secondary-pumk"
                                                                : [
                                                                      "Jatuh Tempo",
                                                                  ].includes(
                                                                      row[
                                                                          col
                                                                              .accessorKey
                                                                      ],
                                                                  )
                                                                ? "badge badge-info-pumk"
                                                                : "badge badge-warning-pumk"
                                                        }
                                                    >
                                                        {capitalizeFirstLetter(
                                                            row[
                                                                col.accessorKey
                                                            ],
                                                        )}
                                                    </div>
                                                ) : toCurrencyColumn.includes(
                                                      col.accessorKey,
                                                  ) ? (
                                                    toCurrency(
                                                        row[col.accessorKey],
                                                    )
                                                ) : toCurrencyOnlyColumn.includes(
                                                      col.accessorKey,
                                                  ) ? (
                                                    toCurrencyOnly(
                                                        row[col.accessorKey],
                                                    )
                                                ) : dateFormatColumn.includes(
                                                      col.accessorKey,
                                                  ) ? (
                                                    row[col.accessorKey] ? (
                                                        dateFormat(
                                                            row[
                                                                col.accessorKey
                                                            ],
                                                        )
                                                    ) : (
                                                        ""
                                                    )
                                                ) : (
                                                    displayValue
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

            {/* Pagination */}
            {isPagination && (
                <>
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
                                        startPage = Math.max(1, endPage - 4);
                                    }

                                    // Generate page numbers
                                    for (let i = startPage; i <= endPage; i++) {
                                        paginationItems.push(
                                            <li
                                                key={i}
                                                className={`page-item ${
                                                    page === i ? "active" : ""
                                                }`}
                                            >
                                                <button
                                                    className="page-link fs-9 "
                                                    onClick={() => setPage(i)}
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
                                                Math.min(prev + 1, totalPages),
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
                                            borderColor: "var(--primary-pumk)",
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
                            >{`Menampilkan ${fromPages} - ${toPages} dari ${totalData}`}</span>
                        </div>
                    </div>
                </>
            )}

            {/* Modal Section */}
            <Modal
                isOpen={isModalOpen}
                title={`${modalHeader}`}
                addClass="modal-lg"
                addStyle={{
                    maxWidth:
                        modules != "kartu_angsuran_jadwal" ? "80%" : "30%",
                }}
                onClose={() => setModalOpen(false)}
            >
                <div
                    style={{
                        height:
                            modules != "kartu_angsuran_jadwal" ? "600px" : "",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    {modules == "mitra_binaan" && (
                        <Table
                            linkDetail={""}
                            apiEndpoint={`${apiModalEndpoint}/${modalid}`}
                            columns={TableListMitraBinaan}
                            toCurrencyColumn={["jumlah_pembiayaan"]}
                            dateFormatColumn={[""]}
                            yearFormatColumn={[""]}
                            sortColumn={sortColumnMitra}
                            sortOrder={sortOrderMitra}
                            setSortColumn={setSortColumnMitra}
                            setSortOrder={setSortOrderMitra}
                        />
                    )}

                    {modules == "kartu_angsuran_jadwal" && (
                        <PaymentProof
                            data={angsuranDetail}
                            onClose={() => setModalOpen(false)}
                        />
                    )}
                </div>
            </Modal>
            <Modal
                title={uploadModalTitle}
                isOpen={isModalUploadOpen}
                addClass="modal-dialog-centered"
                onClose={() => setModalUploadOpen(false)}
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <InputForm
                        type="text"
                        label="Tanggal Pemenuhan"
                        placeholder="Tanggal Pemenuhan"
                        name="tanggal_pemenuhan"
                        value={uploadDate}
                        readOnly={true}
                        required={true}
                        errorMessage={errors.tanggal_pemenuhan}
                        addClassLabel="text-primary-pumk fs-8"
                        className="fs-9"
                    />
                    <FileInputForms
                        label="Upload File"
                        placeholder={"Masukkan file"}
                        onChange={handleFileChange}
                        acceptTypes={"pdf"}
                        required={true}
                        errorMessage={errors.upload_file}
                        addClassLabel="text-primary-pumk fs-8 mt-2"
                        addClassFile="fs-9"
                        multiple={false}
                    />
                    <div className="dropdown-divider"></div>
                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group text-right">
                                <button
                                    type="button"
                                    className={`btn btn-danger fs-8`}
                                    onClick={() => setModalUploadOpen(false)}
                                    style={{
                                        borderRadius: "8px",
                                        minWidth: "120px",
                                        minHeight: "40px",
                                    }}
                                >
                                    Batal
                                </button>
                                <SubmitButton
                                    data={{
                                        form: formState,
                                        status: "selesai",
                                    }}
                                    url={EndPointRoutePumk.CovenantUpload}
                                    addClass="ml-2 fs-8"
                                    setFieldError={setFieldError}
                                    requiredFields={["upload_file"]}
                                    onSuccess={() => setModalUploadOpen(false)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>
            <Modal
                title="Beri alasan penolakan dokumen"
                isOpen={isModalRejectOpen}
                addClass="modal-dialog-centered modal-lg"
                onClose={() => setModalRejectOpen(false)}
            >
                <TextAreaForm
                    label="Alasan"
                    placeholder="Masukan alasan penolakan"
                    name="alasan"
                    value={formRejectState.alasan}
                    required={true}
                    errorMessage={rejectErrors.alasan}
                    addClass="rounded-lg"
                    addClassLabel="text-primary-pumk fs-8"
                    rows={6}
                    onChange={handleRejectChange("alasan")}
                    maxLength={150}
                />
                <div className="modal-footer px-0 pb-0">
                    <button
                        type="button"
                        className={`btn btn-danger fs-8`}
                        onClick={() => setModalRejectOpen(false)}
                        style={{
                            borderRadius: "8px",
                            minWidth: "120px",
                            minHeight: "40px",
                        }}
                    >
                        Batal
                    </button>
                    <SubmitRejectButton
                        data={{
                            form: formRejectState,
                            status: "Ditolak",
                            remarks: formRejectState.alasan,
                        }}
                        url={`${EndPointRoutePumk.CovenantReminderApproval}/${dokumenId}`}
                        addClass="ml-2 fs-8"
                        setFieldError={setFieldRejectError}
                        requiredFields={["alasan"]}
                        onSuccess={() => setModalRejectOpen(false)}
                    />
                </div>
            </Modal>
        </>
    );
};

export default Table;
