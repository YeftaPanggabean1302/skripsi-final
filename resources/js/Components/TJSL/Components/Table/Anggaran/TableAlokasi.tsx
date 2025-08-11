import React, { useState, useEffect } from "react";

interface TableAlokasiProps {
    value?: Record<string, number | string>;
    onChange?: (data: Record<string, number>) => void;
    errorMessage?: string;
    sektorList: any[];
    invalidSectors?: string[]; // <--- add
}

const TableAlokasi: React.FC<TableAlokasiProps> = ({
    value = {},
    onChange,
    errorMessage,
    sektorList,
    invalidSectors = [], // <--- add
}) => {
    const [alokasi, setAlokasi] = useState<Record<string, number | string>>({});

    useEffect(() => {
        setAlokasi(value || {});
    }, [value]);

    const handleNominalChange = (sektor: string, val: string) => {
        const numericVal = val.replace(/[^\d]/g, "");
        const updated = { ...alokasi, [sektor]: numericVal };
        setAlokasi(updated);
        if (onChange) {
            onChange(
                Object.fromEntries(
                    Object.entries(updated).map(([k, v]) => [
                        k,
                        parseInt(v as string) || 0,
                    ]),
                ),
            );
        }
    };

    const formatNumber = (val: string | number) =>
        new Intl.NumberFormat("id-ID").format(parseInt(val as string) || 0);

    const total = sektorList.reduce(
        (sum, sektor) => sum + (parseInt(alokasi[sektor] as string) || 0),
        0,
    );

    return (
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
                <thead>
                    <tr style={{ background: "#F9FBFE" }}>
                        <th
                            className="text-center align-middle"
                            style={{ width: "60%" }}
                        >
                            <b>Sektor Bantuan</b>
                        </th>
                        <th
                            className="text-center align-middle"
                            style={{ width: "40%" }}
                        >
                            <b>Alokasi</b>
                        </th>
                    </tr>
                </thead>
                <tbody className="fs-9">
                    {sektorList.map((sektor) => {
                        const isInvalid = invalidSectors.includes(sektor);
                        const rowBorder = isInvalid
                            ? {
                                  border: "1px solid #E7242A",
                              }
                            : {};
                        return (
                            <tr key={sektor}>
                                <td className="align-middle" style={rowBorder}>
                                    {sektor}
                                </td>
                                <td
                                    className="align-middle"
                                    style={{ minWidth: "180px", ...rowBorder }}
                                >
                                    <div className="input-group">
                                        <span className="input-group-text fs-9 border-0 bg-transparent">
                                            Rp
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control fs-9 border-left-0 border-right-0 border-top-0 bg-transparent text-right border-bottom-0"
                                            value={
                                                alokasi[sektor]
                                                    ? formatNumber(
                                                          alokasi[sektor],
                                                      )
                                                    : ""
                                            }
                                            onChange={(e) =>
                                                handleNominalChange(
                                                    sektor,
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Masukan nominal"
                                            style={{
                                                fontSize: "0.9rem",
                                                background: "transparent",
                                                border: "none",
                                            }}
                                        />
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                    <tr className="fw-bold" style={{ background: "#F9FBFE" }}>
                        <td
                            className="align-middle fs-8"
                            style={{ fontWeight: "bold" }}
                        >
                            Total
                        </td>
                        <td className="align-middle fw-bold text-right">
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
                                    value={formatNumber(total)}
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
            {errorMessage && (
                <span
                    className="fs-9"
                    style={{
                        width: "100%",
                        color: "#FF0000",
                        marginTop: ".25rem",
                        fontSize: "80%",
                        textAlign: "left",
                        fontWeight: "bold",
                    }}
                >
                    {errorMessage}
                </span>
            )}
        </div>
    );
};

export default TableAlokasi;
