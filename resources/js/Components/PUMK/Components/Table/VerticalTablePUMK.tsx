import { dateFormatMonth, toCurrency } from "@/Utils/utils";
import React from "react";

const VerticalTablePUMK = ({
    labels,
    data,
    addClass = "",
    toCurrencyColumn = [],
    dateFormatColumn = [],
}) => {
    if (!data || data.length === 0) {
        return <p>No data available.</p>;
    }

    return (
        <table className={`table ${addClass}`}>
            <tbody>
                {labels.map((label) => (
                    <tr key={label.key}>
                        <th
                            style={{
                                width: "20vw",
                                fontSize: "0.9rem",
                            }}
                            className="table-secondary"
                        >
                            {label.label}
                        </th>
                        {/* {data.map((row, index) => ( */}
                        <td
                            style={{
                                fontSize: "0.8rem",
                            }}
                        >
                            {toCurrencyColumn.includes(label.key)
                                ? toCurrency(data[label.key])
                                : dateFormatColumn.includes(label.key)
                                ? dateFormatMonth(data[label.key])
                                : data[label.key]}
                        </td>
                        {/* ))} */}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default VerticalTablePUMK;
