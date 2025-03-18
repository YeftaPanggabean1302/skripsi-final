import {
    dateFormat,
    dateFormatMonth,
    toCurrency,
    toCurrencyOnly,
} from "@/Utils/utils";
import { Link } from "@inertiajs/inertia-react";
import React, { useState } from "react";

const HorizontalTablePUMK = ({
    columns,
    data,
    linkDetail,
    addClassTable = "",
    toCurrencyColumn = [],
    toCurrencyOnlyColumn = [],
    dateFormatColumn = [],
    yearFormatColumn = [],
    headerBorder = true,
}) => {
    const [loading, setLoading] = useState(false);

    return (
        <table
            className={`table table-hover table-fixed shadow ${addClassTable}`}
            style={{
                tableLayout: "auto",
            }}
        >
            <thead
                style={{
                    backgroundColor: "#F0F0F4",
                }}
                className="fs-8"
            >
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
                                        ? "15%"
                                        : col.header === "Alamat"
                                        ? "30%"
                                        : "",
                                border: headerBorder ? "1px solid #B9B9B9" : "",
                            }}
                        >
                            {col.header}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="fs-9">
                {loading && (
                    <tr>
                        <td colSpan={columns.length} className="text-center">
                            Loading...
                        </td>
                    </tr>
                )}
                {!loading && data.length == 0 ? (
                    <tr>
                        <td colSpan={columns.length} className="text-center">
                            Data Tidak Ditemukan
                        </td>
                    </tr>
                ) : (
                    data.map((row, index) => (
                        <tr key={index}>
                            {columns.map((col) => (
                                <td
                                    key={col.accessorKey}
                                    className={
                                        col.accessorKey === "id" ||
                                        col.accessorKey === "status" ||
                                        yearFormatColumn.includes(
                                            col.accessorKey,
                                        ) ||
                                        dateFormatColumn.includes(
                                            col.accessorKey,
                                        )
                                            ? "text-center align-middle"
                                            : toCurrencyColumn.includes(
                                                  col.accessorKey,
                                              ) ||
                                              toCurrencyOnlyColumn.includes(
                                                  col.accessorKey,
                                              )
                                            ? "text-right align-middle"
                                            : "align-middle"
                                    }
                                >
                                    {col.accessorKey === "id" ? (
                                        <Link
                                            href={`${linkDetail}/${
                                                row[col.accessorKey]
                                            }`}
                                        >
                                            <i className="fa fa-arrow-right"></i>
                                        </Link>
                                    ) : col.accessorKey === "status" ? (
                                        <div
                                            className={
                                                [
                                                    "selesai",
                                                    "tepat waktu",
                                                ].includes(row[col.accessorKey])
                                                    ? "badge badge-success p-2"
                                                    : ["terlambat"].includes(
                                                          row[col.accessorKey],
                                                      )
                                                    ? "badge badge-danger p-2"
                                                    : "badge badge-secondary p-2"
                                            }
                                        >
                                            {row[col.accessorKey] !=
                                                "pending" &&
                                                row[col.accessorKey]
                                                    .charAt(0)
                                                    .toUpperCase() +
                                                    row[col.accessorKey].slice(
                                                        1,
                                                    )}
                                        </div>
                                    ) : toCurrencyColumn.includes(
                                          col.accessorKey,
                                      ) ? (
                                        // If the column key is in `toCurrency` and the value is a number, format it
                                        toCurrency(row[col.accessorKey])
                                    ) : toCurrencyOnlyColumn.includes(
                                          col.accessorKey,
                                      ) ? (
                                        // If the column key is in `toCurrency` and the value is a number, format it
                                        toCurrencyOnly(row[col.accessorKey])
                                    ) : dateFormatColumn.includes(
                                          col.accessorKey,
                                      ) ? (
                                        row[col.accessorKey] ? (
                                            dateFormat(row[col.accessorKey])
                                        ) : (
                                            ""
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
    );
};

export default HorizontalTablePUMK;
