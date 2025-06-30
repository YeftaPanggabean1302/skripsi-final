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

// ...existing code...
const SDGsSelect: React.FC<SDGsSelectProps> = ({
    options,
    values,
    onChange,
    error,
}) => {
    const allSelected = values.length === options.length && options.length > 0;

    const selectAllOption = {
        id: -1,
        nama: "Pilih Semua",
        image_url: "",
    };
    const customOptions = [selectAllOption, ...options];

    const handleChange = (vals: SDGsOption[]) => {
        const filteredVals = vals.filter((v) => v.id !== -1);
        onChange(filteredVals);
    };

    return (
        <div>
            <Select
                multi
                placeholder="Pilih SDGs"
                options={customOptions}
                values={values}
                onChange={handleChange}
                labelField="nama"
                valueField="id"
                className="px-2 text-primary-tjsl"
                style={{
                    minWidth: "17vw",
                    backgroundColor: "#FFFFFF",
                    borderRadius: "8px",
                    fontSize: "0.9rem",
                }}
                itemRenderer={({
                    item,
                    methods,
                }: {
                    item: SDGsOption;
                    methods: any;
                }) => (
                    <div
                        className="d-flex align-items-center"
                        style={{ padding: 6, cursor: "pointer" }}
                        onClick={() => {
                            if (item.id === -1) {
                                // Klik "Pilih Semua"
                                if (allSelected) {
                                    onChange([]);
                                } else {
                                    onChange(options);
                                }
                            } else {
                                if (!methods.isSelected(item)) {
                                    methods.addItem(item);
                                } else {
                                    methods.removeItem(item);
                                }
                            }
                        }}
                    >
                        <input
                            type="checkbox"
                            checked={
                                item.id === -1
                                    ? allSelected
                                    : methods.isSelected(item)
                            }
                            readOnly
                            style={{ marginRight: 8 }}
                        />
                        {item.image_url && item.id !== -1 && (
                            <img
                                src={item.image_url}
                                alt={item.nama}
                                style={{
                                    width: 24,
                                    height: 24,
                                    marginRight: 8,
                                }}
                            />
                        )}
                        <span>{item.nama}</span>
                    </div>
                )}
                contentRenderer={({
                    state,
                    methods,
                }: {
                    state: any;
                    methods: any;
                }) => (
                    <div className="d-flex flex-wrap">
                        {state.values.length === 0 ? (
                            <span className="text-muted">Pilih SDGs</span>
                        ) : (
                            state.values.map((item: SDGsOption) => (
                                <div
                                    key={item.id}
                                    className="d-flex align-items-center mr-2 mb-1"
                                    style={{
                                        background: "#E3EDFF",
                                        borderRadius: 4,
                                        padding: "2px 6px",
                                    }}
                                >
                                    {item.image_url && (
                                        <img
                                            src={item.image_url}
                                            alt={item.nama}
                                            style={{
                                                width: 18,
                                                height: 18,
                                                marginRight: 4,
                                            }}
                                        />
                                    )}
                                    <span>{item.nama}</span>
                                    <span
                                        style={{
                                            cursor: "pointer",
                                            marginLeft: 6,
                                            color: "#dc3545",
                                            fontWeight: "bold",
                                            fontSize: 16,
                                        }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // Hapus item dari values
                                            const newValues = values.filter(
                                                (v: SDGsOption) =>
                                                    v.id !== item.id,
                                            );
                                            onChange(newValues);
                                        }}
                                        title="Hapus"
                                    >
                                        x
                                    </span>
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
};
// ...existing code...
export default SDGsSelect;
