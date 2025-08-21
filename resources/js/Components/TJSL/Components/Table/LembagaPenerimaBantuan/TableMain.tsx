import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import Axios from "axios";
import { dateFormat, toCurrency, toCurrencyOnly } from "@/Utils/utils";
import SelectBox from "../../Inputs/SelectBox";
import { DataPerPage } from "@/Enums/DataPerPage";
import Swal from "sweetalert2";
import { Inertia } from "@inertiajs/inertia";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { EndpointRoute } from "@/Enums/Route";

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
    picFilter?: string | number;
    yearFilter?: string | number;
    statusFilter?: string | number;
    statusLembagaFilter?: string | number;
    statusTerkiniFilter?: string | number;
    lembagaFilter?: string | number;
    startDate?: string | number;
    endDate?: string | number;
    modulFilter?: string | number;
    sortColumn?: string | null;
    sortOrder?: "asc" | "desc" | null;
    setSortColumn?: (column: string | null) => void;
    setSortOrder?: (order: any) => void;
    showPicFilter?: boolean;
    showYearFilter?: boolean;
    showStatusFilter?: boolean;
    showStatusLembagaFilter?: boolean;
    showStatusTerkiniFilter?: boolean;
    showLembagaFilter?: boolean;
    statusFilterMedia?: string | number;
    showStatusNotifikasiFilter?: boolean;
    showEntries?: boolean;
    modules?: string;
    modalHeader?: string;
    truncateColumns?: { accessorKey: string; maxLength: number }[];
    centerTextColumns?: string[];
    capitalizeColumns?: string[];
    snakeCaseColumns?: string[];
    minHeight?: string | number;
    customFilter?: string | number;
    showCustomFilter?: boolean;
    /**
     * Array of column accessorKeys to apply no-wrap and ellipsis (dot) overflow styling
     */
    textNoWrapDot?: string[];
    onActionClick?: (row: any) => void;
}

interface FormState {
    tanggal_pemenuhan: string;
    upload_file: File[] | null;
    covenant_dokumen_id: string | number;
}

interface FormRejectState {
    alasan: string;
}

const TableMain = ({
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
    picFilter,
    statusLembagaFilter,
    sortColumn,
    sortOrder,
    setSortColumn,
    setSortOrder,
    showYearFilter,
    showStatusFilter,
    showPicFilter,
    showStatusLembagaFilter,
    showEntries = true,
    addStyle = {},
    minHeight = "600px",
    customFilter,
    showCustomFilter,
    textNoWrapDot,
    onActionClick,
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
        picFilter,
        statusLembagaFilter,
        customFilter,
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
        picFilter,
        statusLembagaFilter,
        customFilter,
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
                    status_lembaga: showStatusLembagaFilter
                        ? statusLembagaFilter
                        : undefined,
                    year: showYearFilter ? yearFilter : undefined,
                    pic: showPicFilter ? picFilter : undefined,
                    per_page: dataPerPage ?? 10,
                    page,
                    isPagination,
                    sortColumn: sortColumn ?? null,
                    sortOrder: sortOrder ?? "asc",
                    custom: showCustomFilter ? customFilter : undefined,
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
        if (!string || typeof string !== "string") return "";
        return string.charAt(0).toUpperCase() + string.slice(1);
    };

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
                imageUrl: "/images/alert/alert-cancel.svg",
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
                    confirmButton: "border-radius-tjsl fs-8",
                    cancelButton: "border-radius-tjsl fs-8",
                    title: "fw-bolder fs-5",
                    inputLabel: "text-primary-tjsl label-required",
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
                    confirmButton: "border-radius-tjsl fs-8",
                    cancelButton: "border-radius-tjsl fs-8",
                    title: "fw-bolder fs-5",
                    inputLabel: "text-primary-tjsl label-required",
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
                confirmButton: "border-radius-tjsl fs-8",
                cancelButton: "border-radius-tjsl fs-8",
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
                        timer: 3000,
                        timerProgressBar: true,
                    });
                    fetchData();
                } catch (error: any) {
                    let messages = error.response.data?.messages ?? "";

                    if (error.response && error.response.status === 419) {
                        Swal.fire({
                            title: "Warning!",
                            text: "Session has been expired!",
                            icon: "warning",
                            showConfirmButton: false,
                            allowEscapeKey: false,
                            allowOutsideClick: false,
                            timer: 3000,
                            timerProgressBar: true,
                        }).then(() => {
                            Inertia.post(EndpointRoute.Logout);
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

    // Fungsi currency custom: jika null/undefined/""/0, return ""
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
                        <thead
                            className="fs-11"
                            style={{
                                backgroundColor: "#F8F9FF",
                                boxShadow: "unset",
                                border: "1px solid #E2E2E5",
                            }}
                        >
                            <tr>
                                {columns.map((col) => (
                                    <th
                                        key={col.header}
                                        className={
                                            "text-center align-middle fs-11"
                                        }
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
                                            borderTop: "1px solid #E2E2E5",
                                            borderBottom: "1px solid #E2E2E5",
                                            borderLeft: "none",
                                            borderRight: "none",
                                            fontSize: "0.65rem",
                                        }}
                                        onClick={() =>
                                            handleSort(col.accessorKey)
                                        }
                                    >
                                        <div className="d-flex justify-content-center align-items-center">
                                            <span>
                                                {col.header == "Detail"
                                                    ? "Detail"
                                                    : col.header}
                                            </span>
                                            {sorting &&
                                                ![
                                                    "Action",
                                                    "Gambar",
                                                    "Detil",
                                                    "Detail",
                                                ].includes(col.header) && (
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
                                fontSize: "0.65rem",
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
                                            const value = row[col.accessorKey];

                                            if (
                                                col.header === "Aksi" ||
                                                col.accessorKey === "aksi"
                                            ) {
                                                return (
                                                    <td
                                                        key={col.accessorKey}
                                                        className="align-middle text-center"
                                                        style={{}}
                                                    >
                                                        {onActionClick ? (
                                                            <button
                                                                className="btn btn-primary btn-sm"
                                                                onClick={() =>
                                                                    onActionClick(
                                                                        row,
                                                                    )
                                                                }
                                                            >
                                                                Aksi
                                                            </button>
                                                        ) : (
                                                            linkDetail && (
                                                                <Link
                                                                    href={`${linkDetail}/${
                                                                        row[
                                                                            col
                                                                                .accessorKey
                                                                        ]
                                                                    }`}
                                                                >
                                                                    <button className="btn btn-primary btn-sm">
                                                                        Aksi
                                                                    </button>
                                                                </Link>
                                                            )
                                                        )}
                                                    </td>
                                                );
                                            }

                                            return (
                                                <td
                                                    key={col.accessorKey}
                                                    className={
                                                        toCurrencyColumn.includes(
                                                            col.accessorKey,
                                                        )
                                                            ? "text-right align-middle pr-4 text-nowrap"
                                                            : toCurrencyOnlyColumn.includes(
                                                                  col.accessorKey,
                                                              )
                                                            ? "text-right align-middle pr-4 text-nowrap"
                                                            : col.accessorKey ===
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
                                                            : col.accessorKey ===
                                                              "alasan"
                                                            ? "align-middle break-word"
                                                            : "align-middle"
                                                    }
                                                    style={
                                                        textNoWrapDot &&
                                                        textNoWrapDot.includes(
                                                            col.accessorKey,
                                                        )
                                                            ? {
                                                                  whiteSpace:
                                                                      "nowrap",
                                                                  overflow:
                                                                      "hidden",
                                                                  textOverflow:
                                                                      "ellipsis",
                                                                  maxWidth:
                                                                      "1px",
                                                              }
                                                            : undefined
                                                    }
                                                >
                                                    {col.accessorKey ===
                                                    "status" ? (
                                                        <div
                                                            className={
                                                                [
                                                                    "selesai",
                                                                    "Selesai",
                                                                    "tepat waktu",
                                                                    "active",
                                                                    "Aktif",
                                                                    "Disetujui",
                                                                    "Sudah Di Tanda Tangan",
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
                                                                          "Non-Aktif",
                                                                      ].includes(
                                                                          row[
                                                                              col
                                                                                  .accessorKey
                                                                          ],
                                                                      )
                                                                    ? "badge badge-danger-tjsl"
                                                                    : [
                                                                          "jatuh tempo",
                                                                          "Menunggu Persetujuan",
                                                                          "Menunggu Tanda Tangan",
                                                                      ].includes(
                                                                          row[
                                                                              col
                                                                                  .accessorKey
                                                                          ],
                                                                      )
                                                                    ? "badge badge-info-tjsl"
                                                                    : [
                                                                          "baru",
                                                                          "Baru",
                                                                      ].includes(
                                                                          row[
                                                                              col
                                                                                  .accessorKey
                                                                          ],
                                                                      )
                                                                    ? "badge-primary-tjsl-survei"
                                                                    : [
                                                                          "Tidak Survei",
                                                                          "tidak survei",
                                                                      ].includes(
                                                                          row[
                                                                              col
                                                                                  .accessorKey
                                                                          ],
                                                                      )
                                                                    ? "badge-secondary-tjsl-survei"
                                                                    : [
                                                                          "Survei",
                                                                          "survei",
                                                                      ].includes(
                                                                          row[
                                                                              col
                                                                                  .accessorKey
                                                                          ],
                                                                      )
                                                                    ? "badge-success-tjsl-survei"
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
                                                            style={{
                                                                fontSize:
                                                                    "0.6rem",
                                                                minWidth:
                                                                    "unset",
                                                                padding: "9px",
                                                                borderRadius:
                                                                    "5px",
                                                            }}
                                                        >
                                                            {capitalizeFirstLetter(
                                                                row[
                                                                    col
                                                                        .accessorKey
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
                                                        renderCurrency(
                                                            row[
                                                                col.accessorKey
                                                            ],
                                                        )
                                                    ) : toCurrencyOnlyColumn.includes(
                                                          col.accessorKey,
                                                      ) ? (
                                                        renderCurrencyOnly(
                                                            row[
                                                                col.accessorKey
                                                            ],
                                                        )
                                                    ) : dateFormatColumn.includes(
                                                          col.accessorKey,
                                                      ) ? (
                                                        row[col.accessorKey] ? (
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
                                                        onActionClick ? (
                                                            <button
                                                                className="btn btn-link p-0"
                                                                style={{
                                                                    border: "none",
                                                                    background:
                                                                        "none",
                                                                }}
                                                                onClick={() =>
                                                                    onActionClick(
                                                                        row,
                                                                    )
                                                                }
                                                            >
                                                                <i
                                                                    className="fa fa-arrow-right"
                                                                    style={{
                                                                        color: "var(--primary-tjsl)",
                                                                    }}
                                                                ></i>
                                                            </button>
                                                        ) : linkDetail ? (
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
                                                            <i
                                                                className="fa fa-arrow-right"
                                                                style={{
                                                                    color: "var(--primary-tjsl)",
                                                                }}
                                                            ></i>
                                                        )
                                                    ) : col.accessorKey ===
                                                      "image_url" ? (
                                                        value ? (
                                                            <img
                                                                src={value}
                                                                alt="Gambar"
                                                                style={{
                                                                    maxWidth: 80,
                                                                    maxHeight: 80,
                                                                }}
                                                            />
                                                        ) : (
                                                            "-"
                                                        )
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

export default TableMain;
