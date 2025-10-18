import React, { useState, useEffect, useRef, useCallback } from "react";

interface TerminData {
    id: number;
    tanggal_termin: string;
    nominal: number | string;
    uid?: number; // Optional, used for editing
    disabled?: boolean; // <-- add this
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
                uid: initialData[i]?.uid || 0,
                disabled: initialData[i]?.disabled || false, // <-- add this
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

    const handleDateChange = useCallback(
        (id: number, value: string) => {
            // Find if this row is disabled
            const row = terminData.find((item) => item.id === id);
            if (readOnly || row?.disabled) return;
            setTerminData((prev) =>
                prev.map((item) =>
                    item.id === id ? { ...item, tanggal_termin: value } : item,
                ),
            );
        },
        [readOnly, terminData],
    );

    const handleNominalChange = useCallback(
        (id: number, value: string) => {
            const row = terminData.find((item) => item.id === id);
            if (readOnly || row?.disabled) return;
            const numericValue = value.replace(/[^\d]/g, "");
            setTerminData((prev) =>
                prev.map((item) =>
                    item.id === id ? { ...item, nominal: numericValue } : item,
                ),
            );
        },
        [readOnly, terminData],
    );

    const calculateTotal = (): number => {
        return terminData.reduce((total, item) => {
            const nominal =
                typeof item.nominal === "string"
                    ? parseInt(item.nominal) || 0
                    : item.nominal;
            return total + nominal;
        }, 0);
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
                                    width: "40%",
                                    // Remove border here
                                }}
                            >
                                Estimasi Bulan Termin
                            </th>
                            <th
                                className="text-center align-middle"
                                style={{
                                    width: "50%",
                                    borderTopRightRadius: "12px",
                                    // Remove border here
                                }}
                            >
                                Nominal
                            </th>
                        </tr>
                        {terminData.map((item) => (
                            <tr
                                key={item.id}
                                style={{ borderBottom: "1px solid #dee2e6" }}
                            >
                                <td className="text-center align-middle">
                                    {item.id}
                                </td>
                                <td className="text-center align-middle">
                                    <div
                                        style={{
                                            position: "relative",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        {readOnly ? (
                                            <>
                                                <span>
                                                    {item.tanggal_termin
                                                        ? formatMonthYear(
                                                            item.tanggal_termin,
                                                        )
                                                        : "-"}
                                                </span>
                                                {/* Inline SVG calendar icon */}
                                                <span
                                                    style={{
                                                        marginLeft: "2em",
                                                        display: "inline-flex",
                                                        alignItems: "center",
                                                    }}
                                                >
                                                    <svg
                                                        width="28"
                                                        height="16"
                                                        viewBox="0 0 28 30"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <rect
                                                            x="2"
                                                            y="5"
                                                            width="24"
                                                            height="22"
                                                            rx="3"
                                                            stroke="#183B56"
                                                            strokeWidth="2"
                                                        />
                                                        <path
                                                            d="M2 10H26"
                                                            stroke="#183B56"
                                                            strokeWidth="2"
                                                        />
                                                        <rect
                                                            x="7"
                                                            y="15"
                                                            width="2.5"
                                                            height="2.5"
                                                            rx="1.25"
                                                            fill="#183B56"
                                                        />
                                                        <rect
                                                            x="13"
                                                            y="15"
                                                            width="2.5"
                                                            height="2.5"
                                                            rx="1.25"
                                                            fill="#183B56"
                                                        />
                                                        <rect
                                                            x="19"
                                                            y="15"
                                                            width="2.5"
                                                            height="2.5"
                                                            rx="1.25"
                                                            fill="#183B56"
                                                        />
                                                        <rect
                                                            x="7"
                                                            y="21"
                                                            width="2.5"
                                                            height="2.5"
                                                            rx="1.25"
                                                            fill="#183B56"
                                                        />
                                                        <rect
                                                            x="13"
                                                            y="21"
                                                            width="2.5"
                                                            height="2.5"
                                                            rx="1.25"
                                                            fill="#183B56"
                                                        />
                                                        <rect
                                                            x="19"
                                                            y="21"
                                                            width="2.5"
                                                            height="2.5"
                                                            rx="1.25"
                                                            fill="#183B56"
                                                        />
                                                        <rect
                                                            x="7"
                                                            y="3"
                                                            width="2"
                                                            height="4"
                                                            rx="1"
                                                            fill="#183B56"
                                                        />
                                                        <rect
                                                            x="19"
                                                            y="3"
                                                            width="2"
                                                            height="4"
                                                            rx="1"
                                                            fill="#183B56"
                                                        />
                                                    </svg>
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <input
                                                    type="month"
                                                    className="form-control text-center"
                                                    value={item.tanggal_termin}
                                                    onChange={(e) =>
                                                        handleDateChange(
                                                            item.id,
                                                            e.target.value,
                                                        )
                                                    }
                                                    readOnly={
                                                        readOnly ||
                                                        item.disabled
                                                    }
                                                    disabled={item.disabled}
                                                    style={{
                                                        fontSize: "0.9rem",
                                                        padding: "0.5rem",
                                                        background:
                                                            readOnly ||
                                                                item.disabled
                                                                ? "#f9fbfe"
                                                                : "transparent",
                                                        border: "none",
                                                        color: item.tanggal_termin
                                                            ? "#212529"
                                                            : "transparent",
                                                        paddingRight:
                                                            item.tanggal_termin
                                                                ? "2.5rem"
                                                                : "0.5rem",
                                                    }}
                                                />
                                                {/* Show placeholder when no date selected */}
                                                {!item.tanggal_termin && (
                                                    <div
                                                        style={{
                                                            position:
                                                                "absolute",
                                                            left: 0,
                                                            right: 0,
                                                            top: "50%",
                                                            transform:
                                                                "translateY(-50%)",
                                                            color: "#6c757d",
                                                            pointerEvents:
                                                                "none",
                                                            fontSize: "0.9rem",
                                                            textAlign: "center",
                                                        }}
                                                    >
                                                        Pilih bulan termin
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </td>
                                <td className="align-middle">
                                    <div className="input-group">
                                        <span className="input-group-text fs-9 border-0 bg-transparent">
                                            Rp
                                        </span>
                                        {readOnly ? (
                                            <span
                                                className="form-control fs-9 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                                style={{
                                                    background: "#f9fbfe",
                                                    border: "none",
                                                }}
                                            >
                                                {formatNumber(item.nominal)}
                                            </span>
                                        ) : (
                                            <input
                                                type="text"
                                                className="form-control fs-9 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                                value={formatNumber(
                                                    item.nominal,
                                                )}
                                                onChange={(e) =>
                                                    handleNominalChange(
                                                        item.id,
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Masukan nominal"
                                                readOnly={
                                                    readOnly || item.disabled
                                                }
                                                disabled={item.disabled}
                                                style={{
                                                    fontSize: "0.9rem",
                                                    background:
                                                        readOnly ||
                                                            item.disabled
                                                            ? "#f9fbfe"
                                                            : undefined,
                                                    border:
                                                        readOnly ||
                                                            item.disabled
                                                            ? "none"
                                                            : undefined,
                                                }}
                                            />
                                        )}
                                    </div>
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
                                colSpan={2}
                                className="text-center align-middle fs-8"
                                style={{
                                    fontWeight: "bold",
                                    // Remove border here
                                }}
                            >
                                Total Termin
                            </td>
                            <td className="text-end align-middle fw-bold">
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
                                            color: errorMessage
                                                ? "#FF0000"
                                                : undefined, // <-- red if error
                                        }}
                                    />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            {/* Show error below TableDetail if exists */}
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
