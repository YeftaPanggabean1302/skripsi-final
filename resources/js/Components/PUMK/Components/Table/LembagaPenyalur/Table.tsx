import React, { useState, useEffect } from "react";
import { YearList } from "@/Enums/YearList";
import InputDecimalNumber from "./InputFormDecimal";
import SelectForm from "./SelectForm";
import Select from "react-dropdown-select";

const Table = ({ onDataChange }: { onDataChange: (data: any[]) => void }) => {
    // State to store the table rows data
    const [rows, setRows] = useState([
        {
            tahunPenyaluran: "",
            jumlahAnggaran: "",
            provinsiPenyaluran: [],
            wilayahPenyaluran: [],
        },
    ]);

    // Handle change for each input field
    const handleChange =
        (index: number, field: string) => (value: string | number | any) => {
            const updatedRows = [...rows];
            updatedRows[index][field] = value;
            setRows(updatedRows);
        };

    // Add a new row when "Tambah Data Penyaluran" is clicked
    const handleAddRow = () => {
        setRows([
            ...rows,
            {
                tahunPenyaluran: "",
                jumlahAnggaran: "",
                provinsiPenyaluran: [],
                wilayahPenyaluran: [],
            },
        ]);
    };

    // Remove a row at a specific index
    const handleRemoveRow = (index: number) => {
        const updatedRows = rows.filter((_, i) => i !== index);
        setRows(updatedRows);
    };

    // Clear the values of the first row
    const handleClearFirstRow = () => {
        const updatedRows = [...rows];
        updatedRows[0] = {
            tahunPenyaluran: "",
            jumlahAnggaran: "",
            provinsiPenyaluran: [],
            wilayahPenyaluran: [],
        };
        setRows(updatedRows);
    };

    // Call onDataChange when rows data changes
    useEffect(() => {
        onDataChange(rows); // Pass the updated rows to the parent
    }, [rows, onDataChange]); // This should still only run when 'rows' changes

    return (
        <>
            <div className="row mb-3">
                <div className="col-3">
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAddRow}
                    >
                        Tambah Data Penyaluran
                    </button>
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <table
                            className="table table-bordered mb-0"
                            style={{ tableLayout: "auto" }}
                        >
                            <thead className="text-center">
                                <tr>
                                    <th>Tahun Penyaluran</th>
                                    <th>Jumlah Anggaran</th>
                                    <th>Provinsi Penyaluran</th>
                                    <th>Wilayah Penyaluran</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row, index) => (
                                    <tr key={index}>
                                        <td>
                                            <SelectForm
                                                items={YearList}
                                                onChange={handleChange(
                                                    index,
                                                    "tahunPenyaluran",
                                                )}
                                                required={true}
                                            />
                                        </td>
                                        <td>
                                            <InputDecimalNumber
                                                name="jumlah_anggaran_pumk"
                                                value={row.jumlahAnggaran}
                                                onChange={handleChange(
                                                    index,
                                                    "jumlahAnggaran",
                                                )}
                                                placeholder="Masukan anggaran..."
                                            />
                                        </td>
                                        <td>
                                            <Select
                                                multi
                                                options={YearList}
                                                values={row.provinsiPenyaluran}
                                                onChange={(value) =>
                                                    handleChange(
                                                        index,
                                                        "provinsiPenyaluran",
                                                    )(value)
                                                }
                                                placeholder="Pilih provinsi penyaluran..."
                                            />
                                        </td>
                                        <td>
                                            <Select
                                                multi
                                                options={YearList}
                                                values={row.wilayahPenyaluran}
                                                onChange={(value) =>
                                                    handleChange(
                                                        index,
                                                        "wilayahPenyaluran",
                                                    )(value)
                                                }
                                                placeholder="Pilih wilayah penyaluran..."
                                            />
                                        </td>
                                        <td className="text-center">
                                            {/* Render Remove or Clear button based on index */}
                                            {index === 0 ? (
                                                <button
                                                    type="button"
                                                    className="btn btn-warning"
                                                    onClick={
                                                        handleClearFirstRow
                                                    } // Clear the first row's values
                                                >
                                                    <i
                                                        className="fa fa-trash-o"
                                                        aria-hidden="true"
                                                    ></i>
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="btn btn-danger"
                                                    onClick={() =>
                                                        handleRemoveRow(index)
                                                    } // Remove row when clicked
                                                >
                                                    <i
                                                        className="fa fa-trash-o"
                                                        aria-hidden="true"
                                                    ></i>
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Table;
