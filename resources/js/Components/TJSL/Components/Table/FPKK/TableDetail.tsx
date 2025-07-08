import React, { useState, useEffect, useRef, useCallback } from "react";

interface TerminData {
    id: number;
    tanggal_termin: string;
    nominal: number | string;
}

interface TableDetailProps {
    numberOfRows: number;
    totalTermin?: number;
    onDataChange?: (data: TerminData[]) => void;
    initialData?: TerminData[];
    readOnly?: boolean;
}

export const TableDetail: React.FC<TableDetailProps> = ({
    numberOfRows,
    totalTermin = 0,
    onDataChange,
    initialData = [],
    readOnly = false,
}) => {
    const [terminData, setTerminData] = useState<TerminData[]>([]);
    const [totalTerminState, setTotalTerminState] =
        useState<number>(totalTermin);
    const didMount = useRef(false);

    useEffect(() => {
        // Initialize rows based on numberOfRows parameter
        const initData: TerminData[] = [];
        for (let i = 0; i < numberOfRows; i++) {
            initData.push({
                id: i + 1,
                tanggal_termin: initialData[i]?.tanggal_termin || "",
                nominal: initialData[i]?.nominal || "",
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
    }, [numberOfRows, initialData]);

    useEffect(() => {
        if (didMount.current && onDataChange) {
            onDataChange(terminData);
        } else {
            didMount.current = true;
        }
    }, [terminData, onDataChange]);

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

    const handleDateChange = useCallback((id: number, value: string) => {
        setTerminData((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, tanggal_termin: value } : item,
            ),
        );
    }, []);

    const handleNominalChange = useCallback((id: number, value: string) => {
        const numericValue = value.replace(/[^\d]/g, "");
        setTerminData((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, nominal: numericValue } : item,
            ),
        );
    }, []);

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
        return totalTerminState - calculateTotal();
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
                                Tanggal Termin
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
                                style={{
                                    borderBottom: "1px solid #dee2e6",
                                }}
                            >
                                <td className="text-center align-middle">
                                    {item.id}
                                </td>
                                <td className="text-center align-middle">
                                    <div style={{ position: "relative" }}>
                                        <input
                                            type="date"
                                            className="form-control text-center"
                                            value={item.tanggal_termin}
                                            onChange={(e) =>
                                                handleDateChange(
                                                    item.id,
                                                    e.target.value,
                                                )
                                            }
                                            readOnly={readOnly}
                                            style={{
                                                fontSize: "0.9rem",
                                                padding: "0.5rem",
                                                background: readOnly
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
                                                    position: "absolute",
                                                    left: 0,
                                                    right: 0,
                                                    top: "50%",
                                                    transform:
                                                        "translateY(-50%)",
                                                    color: "#6c757d",
                                                    pointerEvents: "none",
                                                    fontSize: "0.9rem",
                                                    textAlign: "center",
                                                }}
                                            >
                                                Pilih tanggal termin
                                            </div>
                                        )}
                                        {/* Show blue calendar icon when date is selected */}
                                        {item.tanggal_termin && (
                                            <div
                                                style={{
                                                    position: "absolute",
                                                    right: "0.5rem",
                                                    top: "50%",
                                                    transform:
                                                        "translateY(-50%)",
                                                    pointerEvents: "none",
                                                }}
                                            >
                                                <svg
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 16 16"
                                                    fill="none"
                                                >
                                                    <rect
                                                        x="2"
                                                        y="3"
                                                        width="12"
                                                        height="11"
                                                        rx="2"
                                                        stroke="#007bff"
                                                        strokeWidth="1"
                                                        fill="none"
                                                    />
                                                    <path
                                                        d="M5 1v2M11 1v2M2 7h12"
                                                        stroke="#007bff"
                                                        strokeWidth="1"
                                                    />
                                                    <rect
                                                        x="4"
                                                        y="9"
                                                        width="2"
                                                        height="2"
                                                        rx="0.5"
                                                        fill="#007bff"
                                                    />
                                                    <rect
                                                        x="7"
                                                        y="9"
                                                        width="2"
                                                        height="2"
                                                        rx="0.5"
                                                        fill="#007bff"
                                                    />
                                                    <rect
                                                        x="10"
                                                        y="9"
                                                        width="2"
                                                        height="2"
                                                        rx="0.5"
                                                        fill="#007bff"
                                                    />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="align-middle">
                                    <div className="input-group">
                                        <span className="input-group-text fs-9 border-0 bg-transparent">
                                            Rp
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control fs-9 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                            value={formatNumber(item.nominal)}
                                            onChange={(e) =>
                                                handleNominalChange(
                                                    item.id,
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Masukan nominal"
                                            readOnly={readOnly}
                                            style={{
                                                fontSize: "0.9rem",
                                                background: readOnly
                                                    ? "#f9fbfe"
                                                    : undefined,
                                                border: readOnly
                                                    ? "none"
                                                    : undefined,
                                            }}
                                        />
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
                                        }}
                                    />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default TableDetail;
