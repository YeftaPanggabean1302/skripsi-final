import { dateFormatMonth, toCurrency } from "@/Utils/utils";
import React from "react";

const VerticalTableTJSL = ({
    labels,
    data,
    addClass = "",
    addStyle = {},
    toCurrencyColumn = [],
    dateFormatColumn = [],
    dokumentColumn = [],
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
        } else if (dokumentColumn.includes(key)) {
            if (Array.isArray(value)) {
                return value.length > 0 ? (
                    <ul style={{
                        margin: 0,
                        paddingLeft: 20,
                    }}>
                        {value.map((doc, index) => (
                            <li key={index}>
                                <a
                                    href={doc.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {doc.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                ) : (
                    "-"
                );
            }
        }
        return value;
    };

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
                        <td
                            style={{
                                border: "1px solid #B9B9B9",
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
