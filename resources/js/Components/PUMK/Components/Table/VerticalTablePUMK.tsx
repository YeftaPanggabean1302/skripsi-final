import { dateFormatMonth, toCurrency } from "@/Utils/utils";
import React from "react";

const VerticalTablePUMK = ({
    labels,
    data,
    addClass = "",
    addStyle = {},
    toCurrencyColumn = [],
    dateFormatColumn = [],
}) => {
    if (!data || data.length === 0) {
        return <p>Tidak ada data yang tersedia.</p>;
    }

    return (
        <table className={`table ${addClass}`} style={addStyle}>
            <tbody>
                {labels.map((label) => (
                    <tr key={label.key}>
                        <th
                            style={{
                                width: "20vw",
                                backgroundColor: "#F0F0F4",
                                border: "1px solid #B9B9B9",
                            }}
                            className="fs-9"
                        >
                            {label.label}
                        </th>
                        {/* {data.map((row, index) => ( */}
                        <td
                            style={{
                                border: "1px solid #B9B9B9",
                            }}
                            className="fs-9"
                        >
                            {data[label.key]
                                ? toCurrencyColumn.includes(label.key)
                                    ? toCurrency(data[label.key])
                                    : dateFormatColumn.includes(label.key)
                                    ? dateFormatMonth(data[label.key])
                                    : data[label.key]
                                : "-"}
                        </td>
                        {/* ))} */}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default VerticalTablePUMK;
