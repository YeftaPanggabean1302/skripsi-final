import React, { useState, useEffect, useRef } from "react";

interface TerminData {
    id: number;
    tanggal_termin: string;
    nominal: number | string;
    kwitansi?: File | string;
    invoice?: File | string | null;
    uid?: number;
}

interface TableDetailProps {
    numberOfRows: number;
    totalTermin?: number;
    onDataChange?: (data: TerminData[]) => void;
    initialData?: TerminData[];
    readOnly?: boolean;
    errorMessage?: string | null;
}

export const TableDetail: React.FC<TableDetailProps> = ({
    numberOfRows,
    totalTermin = 0,
    onDataChange,
    initialData = [],
    readOnly = false,
    errorMessage = null,
}) => {
    const [terminData, setTerminData] = useState<TerminData[]>([]);
    const [totalTerminState, setTotalTerminState] =
        useState<number>(totalTermin);
    const didMount = useRef(false);

    useEffect(() => {
        let rows = numberOfRows;
        if (readOnly && initialData && initialData.length > 0) {
            rows = initialData.length;
        }
        const initData: TerminData[] = [];
        for (let i = 0; i < rows; i++) {
            initData.push({
                id: i + 1,
                tanggal_termin: initialData[i]?.tanggal_termin || "",
                nominal: initialData[i]?.nominal || "",
                kwitansi: initialData[i]?.kwitansi ?? undefined,
                invoice: initialData[i]?.invoice ?? undefined,
                uid: initialData[i]?.uid || 0,
            });
        }
        const isDifferent =
            terminData.length !== initData.length ||
            terminData.some(
                (item, idx) =>
                    item.tanggal_termin !== initData[idx]?.tanggal_termin ||
                    item.nominal !== initData[idx]?.nominal,
            );
        if (isDifferent) {
            setTerminData(initData);
            didMount.current = false;
        }
    }, [numberOfRows, initialData, readOnly]);

    useEffect(() => {
        if (didMount.current && onDataChange && !readOnly) {
            onDataChange(terminData);
        } else {
            didMount.current = true;
        }
    }, [terminData, onDataChange, readOnly]);

    const formatNumber = (value: string | number): string => {
        const numericValue =
            typeof value === "string"
                ? value.replace(/[^\d]/g, "")
                : value.toString();
        const parsed = parseInt(numericValue) || 0;
        return new Intl.NumberFormat("id-ID").format(parsed);
    };

    const formatMonthYear = (value: string) => {
        if (!value) return "-";
        const [year, month] = value.split("-");
        if (!year || !month) return "-";
        const monthNames = [
            "",
            "Januari",
            "Februari",
            "Maret",
            "April",
            "Mei",
            "Juni",
            "Juli",
            "Agustus",
            "September",
            "Oktober",
            "November",
            "Desember",
        ];
        return `${monthNames[parseInt(month, 10)]} ${year}`;
    };

    const calculateTotal = (): number => {
        return terminData.reduce((total, item) => {
            const nominal =
                typeof item.nominal === "string"
                    ? parseInt(item.nominal) || 0
                    : item.nominal;
            return total + nominal;
        }, 0);
    };

    const calculateSisa = (): number => {
        const semuaSudahUpload = terminData.every((item) => !!item.kwitansi);
        if (semuaSudahUpload) return 0;

        const belumKwitansi = terminData.reduce((total, item) => {
            const nominal =
                typeof item.nominal === "string"
                    ? parseInt(item.nominal) || 0
                    : item.nominal;
            return !item.kwitansi ? total + nominal : total;
        }, 0);
        return belumKwitansi;
    };
    const [fileError, setFileError] = useState<string | null>(null);
    const isFileTooLarge = (file: File): boolean =>
        file.size > 10 * 1024 * 1024; //

    return (
        <>
            {/* Table */}
            <div
                className="table-container mb-0"
                style={{ overflow: "hidden", borderRadius: "12px" }}
            >
                <table
                    className="table mb-0"
                    style={{
                        borderCollapse: "separate",
                        borderSpacing: 0,
                        borderRadius: "12px",
                        overflow: "hidden",
                        border: "1px solid #dee2e6",
                    }}
                >
                    <tbody className="fs-9">
                        <tr
                            className="fs-8"
                            style={{
                                background: "#F9FBFE",
                            }}
                        >
                            <th
                                className="text-center align-middle"
                                style={{
                                    width: "10%",
                                    borderTopLeftRadius: "12px",
                                }}
                            >
                                Nomor Termin
                            </th>
                            <th
                                className="text-center align-middle"
                                style={{
                                    width: "20%",
                                }}
                            >
                                Tanggal Termin
                            </th>
                            <th
                                className="text-center align-middle"
                                style={{
                                    width: "20%",
                                    borderTopRightRadius: "12px",
                                }}
                            >
                                Nominal
                            </th>
                            <th
                                className="text-center align-middle"
                                style={{
                                    width: "25%",
                                    borderTopRightRadius: "12px",
                                }}
                            >
                                Kwitansi
                                <span style={{ color: "red" }}> *</span>
                            </th>
                            <th
                                className="text-center align-middle"
                                style={{
                                    width: "25%",
                                    borderTopRightRadius: "12px",
                                }}
                            >
                                Invoice
                            </th>
                        </tr>
                        {terminData.map((item, idx) => {
                            // Check if previous kwitansi is uploaded
                            const prevKwitansiUploaded =
                                idx === 0 || !!terminData[idx - 1]?.kwitansi;

                            // Check if previous invoice is uploaded
                            const prevInvoiceUploaded =
                                idx === 0 || !!terminData[idx - 1]?.kwitansi;

                            return (
                                <tr
                                    key={item.id}
                                    style={{
                                        borderBottom: "1px solid #dee2e6",
                                    }}
                                >
                                    <td className="text-center align-middle">
                                        {item.id}
                                    </td>
                                    <td className="text-center align-middle">
                                        {item.tanggal_termin
                                            ? formatMonthYear(
                                                  item.tanggal_termin,
                                              )
                                            : "-"}
                                    </td>
                                    <td className="input-group">
                                        <span className="input-group-text fs-9 border-0 bg-transparent">
                                            Rp
                                        </span>
                                        <span
                                            className="form-control fs-9 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                            style={{
                                                background: "#f9fbfe",
                                                border: "none",
                                            }}
                                        >
                                            {formatNumber(item.nominal)}
                                        </span>
                                    </td>
                                    <td className="text-center align-middle">
                                        {readOnly ? (
                                            typeof item.kwitansi === "string" &&
                                            item.kwitansi ? (
                                                <a
                                                    href={`/storage/tjsl/uploads/spm_pum/kwitansi/${item.kwitansi}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        color: "#0090FF",
                                                        textDecoration:
                                                            "underline",
                                                    }}
                                                >
                                                    {String(item.kwitansi)
                                                        .split("/")
                                                        .pop()}
                                                </a>
                                            ) : (
                                                <span>
                                                    {item.kwitansi instanceof
                                                    File
                                                        ? item.kwitansi.name
                                                        : "-"}
                                                </span>
                                            )
                                        ) : item.kwitansi ? (
                                            <div
                                                className="d-flex justify-content-between align-items-center"
                                                style={{ width: "100%" }}
                                            >
                                                <span
                                                    style={{
                                                        fontSize: "0.95em",
                                                        overflow: "hidden",
                                                        textOverflow:
                                                            "ellipsis",
                                                        whiteSpace: "nowrap",
                                                        maxWidth: "70%",
                                                    }}
                                                >
                                                    {typeof item.kwitansi ===
                                                    "string"
                                                        ? item.kwitansi
                                                        : item.kwitansi.name}
                                                </span>
                                                <label
                                                    className={`text-primary ${
                                                        !prevKwitansiUploaded
                                                            ? "disabled"
                                                            : ""
                                                    }`}
                                                    style={{
                                                        cursor: prevKwitansiUploaded
                                                            ? "pointer"
                                                            : "not-allowed",
                                                        marginBottom: 0,
                                                        marginLeft: "8px",
                                                        fontWeight: "bold",
                                                        opacity:
                                                            prevKwitansiUploaded
                                                                ? 1
                                                                : 0.5,
                                                    }}
                                                >
                                                    Upload file
                                                    <input
                                                        type="file"
                                                        hidden
                                                        accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                                                        disabled={
                                                            !prevKwitansiUploaded
                                                        }
                                                        onChange={(e) => {
                                                            const file =
                                                                e.target
                                                                    .files?.[0];
                                                            if (file) {
                                                                if (
                                                                    isFileTooLarge(
                                                                        file,
                                                                    )
                                                                ) {
                                                                    setFileError(
                                                                        "Maximum size: 10MB",
                                                                    );
                                                                    return;
                                                                }
                                                                setFileError(
                                                                    null,
                                                                ); // clear error
                                                                setTerminData(
                                                                    (prev) =>
                                                                        prev.map(
                                                                            (
                                                                                itm,
                                                                            ) =>
                                                                                itm.id ===
                                                                                item.id
                                                                                    ? {
                                                                                          ...itm,
                                                                                          kwitansi:
                                                                                              file,
                                                                                      }
                                                                                    : itm,
                                                                        ),
                                                                );
                                                            }
                                                        }}
                                                    />
                                                </label>
                                            </div>
                                        ) : (
                                            <div
                                                className="d-flex justify-content-center align-items-center"
                                                style={{ width: "100%" }}
                                            >
                                                <label
                                                    className={`text-primary ${
                                                        !prevKwitansiUploaded
                                                            ? "disabled"
                                                            : ""
                                                    }`}
                                                    style={{
                                                        cursor: prevKwitansiUploaded
                                                            ? "pointer"
                                                            : "not-allowed",
                                                        marginBottom: 0,
                                                        fontWeight: "bold",
                                                        opacity:
                                                            prevKwitansiUploaded
                                                                ? 1
                                                                : 0.5,
                                                    }}

                                                    // kwitansi
                                                >
                                                    Upload file
                                                    <input
                                                        type="file"
                                                        hidden
                                                        accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                                                        disabled={
                                                            !prevKwitansiUploaded
                                                        }
                                                        onChange={(e) => {
                                                            const file =
                                                                e.target
                                                                    .files?.[0];
                                                            if (file) {
                                                                if (
                                                                    isFileTooLarge(
                                                                        file,
                                                                    )
                                                                ) {
                                                                    setFileError(
                                                                        "Maximum size: 10MB",
                                                                    );
                                                                    return;
                                                                }
                                                                setFileError(
                                                                    null,
                                                                ); // clear error
                                                                setTerminData(
                                                                    (prev) =>
                                                                        prev.map(
                                                                            (
                                                                                itm,
                                                                            ) =>
                                                                                itm.id ===
                                                                                item.id
                                                                                    ? {
                                                                                          ...itm,
                                                                                          kwitansi:
                                                                                              file,
                                                                                      }
                                                                                    : itm,
                                                                        ),
                                                                );
                                                            }
                                                        }}
                                                    />
                                                </label>
                                            </div>
                                        )}
                                    </td>
                                    <td className="text-center align-middle">
                                        {readOnly ? (
                                            typeof item.invoice === "string" &&
                                            item.invoice ? (
                                                <a
                                                    href={`/storage/tjsl/uploads/spm_pum/invoice/${item.invoice}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        color: "#0090FF",
                                                        textDecoration:
                                                            "underline",
                                                    }}
                                                >
                                                    {String(item.invoice)
                                                        .split("/")
                                                        .pop()}
                                                </a>
                                            ) : (
                                                <span>
                                                    {item.invoice instanceof
                                                    File
                                                        ? item.invoice.name
                                                        : "-"}
                                                </span>
                                            )
                                        ) : item.invoice ? (
                                            <div
                                                className="d-flex justify-content-between align-items-center"
                                                style={{ width: "100%" }}
                                            >
                                                <span
                                                    style={{
                                                        fontSize: "0.95em",
                                                        overflow: "hidden",
                                                        textOverflow:
                                                            "ellipsis",
                                                        whiteSpace: "nowrap",
                                                        maxWidth: "70%",
                                                    }}
                                                >
                                                    {typeof item.invoice ===
                                                    "string"
                                                        ? item.invoice
                                                        : item.invoice.name}
                                                </span>
                                                <label
                                                    className={`text-primary ${
                                                        !prevInvoiceUploaded
                                                            ? "disabled"
                                                            : ""
                                                    }`}
                                                    style={{
                                                        cursor: prevInvoiceUploaded
                                                            ? "pointer"
                                                            : "not-allowed",
                                                        marginBottom: 0,
                                                        marginLeft: "8px",
                                                        fontWeight: "bold",
                                                        opacity:
                                                            prevInvoiceUploaded
                                                                ? 1
                                                                : 0.5,
                                                    }}
                                                    // invoice
                                                >
                                                    Upload file
                                                    <input
                                                        type="file"
                                                        hidden
                                                        disabled={
                                                            !prevInvoiceUploaded
                                                        }
                                                        onChange={(e) => {
                                                            const file =
                                                                e.target
                                                                    .files?.[0];
                                                            if (file) {
                                                                if (
                                                                    isFileTooLarge(
                                                                        file,
                                                                    )
                                                                ) {
                                                                    setFileError(
                                                                        "Maximum size: 10MB",
                                                                    );
                                                                    return;
                                                                }
                                                                setFileError(
                                                                    null,
                                                                ); // clear error
                                                                setTerminData(
                                                                    (prev) =>
                                                                        prev.map(
                                                                            (
                                                                                itm,
                                                                            ) =>
                                                                                itm.id ===
                                                                                item.id
                                                                                    ? {
                                                                                          ...itm,
                                                                                          invoice:
                                                                                              file,
                                                                                      }
                                                                                    : itm,
                                                                        ),
                                                                );
                                                            }
                                                        }}
                                                    />
                                                </label>
                                            </div>
                                        ) : (
                                            <div
                                                className="d-flex justify-content-center align-items-center"
                                                style={{ width: "100%" }}
                                            >
                                                <label
                                                    className={`text-primary ${
                                                        !prevInvoiceUploaded
                                                            ? "disabled"
                                                            : ""
                                                    }`}
                                                    style={{
                                                        cursor: prevInvoiceUploaded
                                                            ? "pointer"
                                                            : "not-allowed",
                                                        marginBottom: 0,
                                                        fontWeight: "bold",
                                                        opacity:
                                                            prevInvoiceUploaded
                                                                ? 1
                                                                : 0.5,
                                                    }}
                                                    // invoice
                                                >
                                                    Upload file
                                                    <input
                                                        type="file"
                                                        hidden
                                                        disabled={
                                                            !prevInvoiceUploaded
                                                        }
                                                        onChange={(e) => {
                                                            const file =
                                                                e.target
                                                                    .files?.[0];
                                                            if (file) {
                                                                if (
                                                                    isFileTooLarge(
                                                                        file,
                                                                    )
                                                                ) {
                                                                    setFileError(
                                                                        "Maximum size: 10MB",
                                                                    );
                                                                    return;
                                                                }
                                                                setFileError(
                                                                    null,
                                                                ); // clear error
                                                                setTerminData(
                                                                    (prev) =>
                                                                        prev.map(
                                                                            (
                                                                                itm,
                                                                            ) =>
                                                                                itm.id ===
                                                                                item.id
                                                                                    ? {
                                                                                          ...itm,
                                                                                          invoice:
                                                                                              file,
                                                                                      }
                                                                                    : itm,
                                                                        ),
                                                                );
                                                            }
                                                        }}
                                                    />
                                                </label>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                        <tr
                            className="fw-bold"
                            style={{
                                background: "#F9FBFE",
                            }}
                        >
                            <td
                                colSpan={3}
                                className="text-center align-middle fs-8"
                                style={{
                                    fontWeight: "bold",
                                    borderRight: "1px solid #dee2e6",
                                }}
                            >
                                Total Nominal
                            </td>
                            <td
                                className="text-end align-middle fw-bold"
                                colSpan={2}
                            >
                                <div className="input-group">
                                    <span
                                        className="input-group-text fs-8 border-0 bg-transparent"
                                        style={{ fontWeight: "bold" }}
                                    >
                                        Rp
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control fs-8 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                        value={formatNumber(calculateTotal())}
                                        readOnly
                                        style={{
                                            background: "#f9fbfe",
                                            border: "none",
                                            fontWeight: "bold",
                                        }}
                                    />
                                </div>
                            </td>
                        </tr>
                        <tr
                            className="fw-bold"
                            style={{
                                background: "#F9FBFE",
                            }}
                        >
                            <td
                                colSpan={3}
                                className="text-center align-middle fs-8"
                                style={{
                                    fontWeight: "bold",
                                    borderRight: "1px solid #dee2e6",
                                }}
                            >
                                Sisa Nominal
                            </td>
                            <td
                                className="text-end align-middle fw-bold"
                                colSpan={2}
                            >
                                <div className="input-group">
                                    <span
                                        className="input-group-text fs-8 border-0 bg-transparent"
                                        style={{ fontWeight: "bold" }}
                                    >
                                        Rp
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control fs-8 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                        value={formatNumber(calculateSisa())}
                                        readOnly
                                        style={{
                                            background: "#f9fbfe",
                                            border: "none",
                                            fontWeight: "bold",
                                        }}
                                    />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            {/* Error Message */}
            {errorMessage && (
                <div
                    className="fs-10"
                    style={{
                        width: "100%",
                        color: "#FF0000",
                        marginTop: ".25rem",
                        fontSize: "80%",
                        textAlign: "left",
                    }}
                >
                    {errorMessage}
                </div>
            )}
            {fileError && (
                <div
                    className="fs-10"
                    style={{
                        width: "100%",
                        color: "#FF0000",
                        marginTop: ".25rem",
                        fontSize: "80%",
                        textAlign: "left",
                    }}
                >
                    {fileError}
                </div>
            )}
        </>
    );
};

export default TableDetail;
