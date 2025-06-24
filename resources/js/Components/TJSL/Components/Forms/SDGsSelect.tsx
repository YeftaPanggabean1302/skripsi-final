import React from "react";
import Select from "react-dropdown-select";

interface SDGsOption {
    id: number;
    nama: string;
    image_url: string;
}

interface SDGsSelectProps {
    options: SDGsOption[];
    values: SDGsOption[];
    onChange: (values: SDGsOption[]) => void;
    error?: string;
}

const SDGsSelect: React.FC<SDGsSelectProps> = ({
    options,
    values,
    onChange,
    error,
}) => (
    <div>
        <Select
            multi
            placeholder="Pilih SDGs"
            options={options}
            values={values}
            onChange={onChange}
            labelField="nama"
            valueField="id"
            className="px-2 text-primary-tjsl"
            style={{
                minWidth: "17vw",
                backgroundColor: "#FFFFFF",
                borderRadius: "8px",
                fontSize: "0.9rem",
            }}
            itemRenderer={({ item, methods }) => (
                <div
                    className="d-flex align-items-center"
                    style={{ padding: 6, cursor: "pointer" }}
                    onClick={() => methods.addItem(item)}
                >
                    <img
                        src={item.image_url || "/default-image.png"} // Ganti images ke image_url
                        alt={item.nama}
                        style={{ width: 24, height: 24, marginRight: 8 }}
                    />
                    <span>{item.nama}</span>
                </div>
            )}
            contentRenderer={({ props, state }) => (
                <div className="d-flex flex-wrap">
                    {state.values.length === 0 ? (
                        <span className="text-muted">Pilih SDGs</span>
                    ) : (
                        state.values.map((item: SDGsOption) => (
                            <div
                                key={item.id}
                                className="d-flex align-items-center mr-2 mb-1"
                                style={{
                                    background: "#f1f1f1",
                                    borderRadius: 4,
                                    padding: "2px 6px",
                                }}
                            >
                                <img
                                    src={item.image_url}
                                    alt={item.nama}
                                    style={{
                                        width: 18,
                                        height: 18,
                                        marginRight: 4,
                                    }}
                                />
                                <span>{item.nama}</span>
                            </div>
                        ))
                    )}
                </div>
            )}
        />
        {error && (
            <div
                className="fs-10"
                style={{
                    width: "100%",
                    color: "#dc3545",
                    marginTop: ".25rem",
                    fontSize: "80%",
                }}
            >
                {error}
            </div>
        )}
    </div>
);

export default SDGsSelect;
