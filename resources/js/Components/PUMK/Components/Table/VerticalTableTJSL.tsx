import { dateFormatMonth, toCurrency } from "@/Utils/utils";
import React from "react";

const VerticalTableTJSL = ({
    labels,
    data,
    addClass = "",
    addStyle = {},
    toCurrencyColumn = [],
    dateFormatColumn = [],
    htmlColumn = [], // Add new prop for HTML columns
}) => {
    if (!data || data.length === 0) {
        return <p>Tidak ada data yang tersedia.</p>;
    }

    // Helper function to render cell content based on column type
    const renderCellContent = (key, value) => {
        if (!value) return "-";

        if (htmlColumn.includes(key)) {
            return <div dangerouslySetInnerHTML={{ __html: value }} />;
        } else if (toCurrencyColumn.includes(key)) {
            return toCurrency(value);
        } else if (dateFormatColumn.includes(key)) {
            return dateFormatMonth(value);
        }
        return value;
    };

    return (
        <table
            className={`table ${addClass}`}
            style={{
                ...addStyle,
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid #E2E2E5",
                borderCollapse: "separate",
                borderSpacing: 0,
            }}
        >
            <tbody>
                {labels.map((label, idx) => (
                    <tr key={label.key}>
                        <th
                            style={{
                                width: "20vw",
                                backgroundColor: "#F8F9FF",
                                borderRight: "1px solid #E2E2E5",
                                borderBottom:
                                    idx === labels.length - 1
                                        ? "none"
                                        : "1px solid #E2E2E5",
                                borderTop: idx === 0 ? "none" : undefined,
                                borderLeft: "none",
                                borderTopLeftRadius: idx === 0 ? "12px" : 0,
                                borderBottomLeftRadius:
                                    idx === labels.length - 1 ? "12px" : 0,
                            }}
                            className="fs-9"
                        >
                            {label.label}
                        </th>
                        <td
                            style={{
                                borderBottom:
                                    idx === labels.length - 1
                                        ? "none"
                                        : "1px solid #E2E2E5",
                                borderTop: idx === 0 ? "none" : undefined,
                                borderRight: "none",
                                borderTopRightRadius: idx === 0 ? "12px" : 0,
                                borderBottomRightRadius:
                                    idx === labels.length - 1 ? "12px" : 0,
                            }}
                            className="fs-9"
                        >
                            {data[label.key]
                                ? renderCellContent(label.key, data[label.key])
                                : "-"}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default VerticalTableTJSL;
