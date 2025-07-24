import React, { useState, useEffect, useRef, useCallback } from "react";

interface TerminData {
    id: number;
    tanggal_termin: string;
    nominal: number | string;
    kwitansi?: File;
    invoice?: File | null;
    uid?: number; // Optional, used for editing
}

interface TableDetailProps {
    numberOfRows: number;
    totalTermin?: number;
    onDataChange?: (data: TerminData[]) => void;
    initialData?: TerminData[];
    readOnly?: boolean;
    errorMessage?: string | null; // <-- add this line
}

export const TableDetail: React.FC<TableDetailProps> = ({
    numberOfRows,
    totalTermin = 0,
    onDataChange,
    initialData = [],
    readOnly = false,
    errorMessage = null, // <-- add this line
}) => {
    const [terminData, setTerminData] = useState<TerminData[]>([]);
    const [totalTerminState, setTotalTerminState] =
        useState<number>(totalTermin);
    const didMount = useRef(false);

    useEffect(() => {
        // Initialize rows based on numberOfRows parameter or initialData length if readOnly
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
                uid: initialData[i]?.uid || 0, // Use uid if available
            });
        }
        // Only update state if data actually changed
        const isDifferent =
            terminData.length !== initData.length ||
            terminData.some(
                (item, idx) =>
                    item.tanggal_termin !== initData[idx]?.tanggal_termin ||
                    item.nominal !== initData[idx]?.nominal,
            );
        if (isDifferent) {
            setTerminData(initData);
            didMount.current = false; // Reset so next effect skips callback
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
        if (!value) return "";
        const numericValue =
            typeof value === "string"
                ? value.replace(/[^\d]/g, "")
                : value.toString();
        return new Intl.NumberFormat("id-ID").format(
            parseInt(numericValue) || 0,
        );
    };
    // Helper to format month-year string (e.g., "2024-06" => "Juni 2024")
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

    const handleTerminDataChange = (data, value: string) => {
        // Pastikan setiap row punya kwitansi dan invoice
        const updatedData = data.map((row) => ({
            ...row,
            kwitansi: row.kwitansi || "",
            invoice: row.invoice || "",
        }));
        setTerminData(updatedData);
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
                                    // Remove border here
                                }}
                            >
                                Nomor Termin
                            </th>
                            <th
                                className="text-center align-middle"
                                style={{
                                    width: "20%",
                                    // Remove border here
                                }}
                            >
                                Tanggal Termin
                            </th>
                            <th
                                className="text-center align-middle"
                                style={{
                                    width: "20%",
                                    borderTopRightRadius: "12px",
                                    // Remove border here
                                }}
                            >
                                Nominal
                            </th>
                            <th
                                className="text-center align-middle"
                                style={{
                                    width: "25%",
                                    borderTopRightRadius: "12px",
                                    // Remove border here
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
                                    // Remove border here
                                }}
                            >
                                Invoice
                            </th>
                        </tr>
                        {terminData.map((item) => (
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
                                        ? formatMonthYear(item.tanggal_termin)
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
                                <td className="align-middle">
                                    {readOnly ? (
                                        <span>
                                            {typeof item.kwitansi === "string"
                                                ? item.kwitansi
                                                : item.kwitansi?.name ?? "-"}
                                        </span>
                                    ) : item.kwitansi ? (
                                        // Jika sudah upload, nama file di kiri, tombol di kanan
                                        <div
                                            className="d-flex justify-content-between align-items-center"
                                            style={{ width: "100%" }}
                                        >
                                            <span
                                                style={{
                                                    fontSize: "0.95em",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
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
                                                className="text-primary"
                                                style={{
                                                    cursor: "pointer",
                                                    marginBottom: 0,
                                                    marginLeft: "8px",
                                                    fontWeight: "bold",
                                                }}
                                            >
                                                Upload file
                                                <input
                                                    type="file"
                                                    hidden
                                                    onChange={(e) =>
                                                        e.target.files?.[0] &&
                                                        setTerminData((prev) =>
                                                            prev.map((itm) =>
                                                                itm.id ===
                                                                item.id
                                                                    ? {
                                                                          ...itm,
                                                                          kwitansi:
                                                                              e
                                                                                  .target
                                                                                  .files?.[0],
                                                                      }
                                                                    : itm,
                                                            ),
                                                        )
                                                    }
                                                />
                                            </label>
                                        </div>
                                    ) : (
                                        // Jika belum upload, tombol di tengah
                                        <div
                                            className="d-flex justify-content-center align-items-center"
                                            style={{ width: "100%" }}
                                        >
                                            <label
                                                className="text-primary"
                                                style={{
                                                    cursor: "pointer",
                                                    marginBottom: 0,
                                                    fontWeight: "bold",
                                                }}
                                            >
                                                Upload file
                                                <input
                                                    type="file"
                                                    hidden
                                                    onChange={(e) =>
                                                        e.target.files?.[0] &&
                                                        setTerminData((prev) =>
                                                            prev.map((itm) =>
                                                                itm.id ===
                                                                item.id
                                                                    ? {
                                                                          ...itm,
                                                                          kwitansi:
                                                                              e
                                                                                  .target
                                                                                  .files?.[0],
                                                                      }
                                                                    : itm,
                                                            ),
                                                        )
                                                    }
                                                />
                                            </label>
                                        </div>
                                    )}
                                </td>
                                <td className="align-middle">
                                    {readOnly ? (
                                        <span>
                                            {typeof item.invoice === "string"
                                                ? item.invoice
                                                : item.invoice?.name ?? "-"}
                                        </span>
                                    ) : item.invoice ? (
                                        <div
                                            className="d-flex justify-content-between align-items-center"
                                            style={{ width: "100%" }}
                                        >
                                            <span
                                                style={{
                                                    fontSize: "0.95em",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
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
                                                className="text-primary"
                                                style={{
                                                    cursor: "pointer",
                                                    marginBottom: 0,
                                                    marginLeft: "8px",
                                                    fontWeight: "bold",
                                                }}
                                            >
                                                Upload file
                                                <input
                                                    type="file"
                                                    hidden
                                                    onChange={(e) =>
                                                        e.target.files?.[0] &&
                                                        setTerminData((prev) =>
                                                            prev.map((itm) =>
                                                                itm.id ===
                                                                item.id
                                                                    ? {
                                                                          ...itm,
                                                                          invoice:
                                                                              e
                                                                                  .target
                                                                                  .files?.[0],
                                                                      }
                                                                    : itm,
                                                            ),
                                                        )
                                                    }
                                                />
                                            </label>
                                        </div>
                                    ) : (
                                        <div
                                            className="d-flex justify-content-center align-items-center"
                                            style={{ width: "100%" }}
                                        >
                                            <label
                                                className="text-primary"
                                                style={{
                                                    cursor: "pointer",
                                                    marginBottom: 0,
                                                    fontWeight: "bold",
                                                }}
                                            >
                                                Upload file
                                                <input
                                                    type="file"
                                                    hidden
                                                    onChange={(e) =>
                                                        e.target.files?.[0] &&
                                                        setTerminData((prev) =>
                                                            prev.map((itm) =>
                                                                itm.id ===
                                                                item.id
                                                                    ? {
                                                                          ...itm,
                                                                          invoice:
                                                                              e
                                                                                  .target
                                                                                  .files?.[0],
                                                                      }
                                                                    : itm,
                                                            ),
                                                        )
                                                    }
                                                />
                                            </label>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                        <tr
                            className="fw-bold"
                            style={{
                                background: "#F9FBFE",
                            }}
                        >
                            <td
                                colSpan={5}
                                className="text-center align-middle fs-8"
                                style={{
                                    fontWeight: "bold",
                                }}
                            >
                                <div className="d-flex justify-content-between align-items-center px-4">
                                    <span>Total Nominal</span>
                                    <div
                                        className="input-group"
                                        style={{ width: "200px" }}
                                    >
                                        <span
                                            className="input-group-text fs-8 border-0 bg-transparent"
                                            style={{ fontWeight: "bold" }}
                                        >
                                            Rp
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control fs-8 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                            value={formatNumber(
                                                calculateTotal(),
                                            )}
                                            readOnly
                                            style={{
                                                background: "#f9fbfe",
                                                border: "none",
                                                fontWeight: "bold",
                                            }}
                                        />
                                    </div>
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
                                colSpan={5}
                                className="text-center align-middle fs-8"
                                style={{
                                    fontWeight: "bold",
                                }}
                            >
                                <div className="d-flex justify-content-between align-items-center px-4">
                                    <span>Sisa Nominal</span>
                                    <div
                                        className="input-group"
                                        style={{ width: "200px" }}
                                    >
                                        <span
                                            className="input-group-text fs-8 border-0 bg-transparent"
                                            style={{ fontWeight: "bold" }}
                                        >
                                            Rp
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control fs-8 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                            value={formatNumber(
                                                calculateSisa() || 0,
                                            )}
                                            readOnly
                                            style={{
                                                background: "#f9fbfe",
                                                border: "none",
                                                fontWeight: "bold",
                                            }}
                                        />
                                    </div>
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
        </>
    );
};

export default TableDetail;
