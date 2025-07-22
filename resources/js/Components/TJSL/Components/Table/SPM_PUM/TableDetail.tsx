import React, { useState, useEffect, useRef, useCallback } from "react";

interface TerminData {
    id: number;
    tanggal_termin: string;
    nominal: number | string;
    kwitansi?: File | null;
    invoice?: File | null;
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

    const handleDateChange = useCallback(
        (id: number, value: string) => {
            if (readOnly) return;
            setTerminData((prev) =>
                prev.map((item) =>
                    item.id === id ? { ...item, tanggal_termin: value } : item,
                ),
            );
        },
        [readOnly],
    );

    const handleNominalChange = useCallback(
        (id: number, value: string) => {
            if (readOnly) return;
            const numericValue = value.replace(/[^\d]/g, "");
            setTerminData((prev) =>
                prev.map((item) =>
                    item.id === id ? { ...item, nominal: numericValue } : item,
                ),
            );
        },
        [readOnly],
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
                                    {item.tanggal_termin}
                                </td>
                                <td className="text-center align-middle">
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
                                        <span>
                                            {item.kwitansi?.name ?? "-"}
                                        </span>
                                    ) : (
                                        <label
                                            className="text-primary"
                                            style={{ cursor: "pointer" }}
                                        >
                                            Upload file
                                            <input
                                                type="file"
                                                hidden
                                                onChange={(e) =>
                                                    e.target.files?.[0] &&
                                                    setTerminData((prev) =>
                                                        prev.map((itm) =>
                                                            itm.id === item.id
                                                                ? {
                                                                      ...itm,
                                                                      kwitansi:
                                                                          e
                                                                              .target
                                                                              .files?.[0] ||
                                                                          null,
                                                                  }
                                                                : itm,
                                                        ),
                                                    )
                                                }
                                            />
                                        </label>
                                    )}
                                </td>
                                <td className="text-center align-middle">
                                    {readOnly ? (
                                        <span>{item.invoice?.name ?? "-"}</span>
                                    ) : (
                                        <label
                                            className="text-primary"
                                            style={{ cursor: "pointer" }}
                                        >
                                            Upload file
                                            <input
                                                type="file"
                                                hidden
                                                onChange={(e) =>
                                                    e.target.files?.[0] &&
                                                    setTerminData((prev) =>
                                                        prev.map((itm) =>
                                                            itm.id === item.id
                                                                ? {
                                                                      ...itm,
                                                                      invoice:
                                                                          e
                                                                              .target
                                                                              .files?.[0] ||
                                                                          null,
                                                                  }
                                                                : itm,
                                                        ),
                                                    )
                                                }
                                            />
                                        </label>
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
                                colSpan={2}
                                className="text-center align-middle fs-8"
                                style={{
                                    fontWeight: "bold",
                                    // Remove border here
                                }}
                            >
                                Total Nominal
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
                                Sisa Nominal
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
