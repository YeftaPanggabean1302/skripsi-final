import React, { useState, useEffect, useCallback } from "react";
import InputDecimalNumber from "../../Table/LembagaPenyalur/InputFormDecimal";
import SelectForm from "../../Table/LembagaPenyalur/SelectForm";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import Axios from "axios";
import InputForm from "./InputForms";

const fetchSektor = async () => {
    try {
        const response = await Axios.get(EndPointRoutePumk.SektorPenyalurList2);
        const data = response.data || [];
        return data;
    } catch (error) {
        console.error("Error fetching data:", error);
        return [];
    }
};

interface TableProps {
    data?: any; // Optional prop to pass pre-existing data
    onDataChange: (data: any[]) => void;
}

const Table = ({ data = [], onDataChange }: TableProps) => {
    const [rows, setRows] = useState([
        {
            id: 0,
            active: false,
            nama_mitra_binaan: "",
            nik: "",
            alamat: "",
            nomor_telepon: "",
            jenis_usaha: "",
            sektor_penyaluran: "",
            jumlah_pembiayaan: "",
        },
    ]);

    const [sektors, setSektors] = useState<any[]>([]);
    const [selectedYears, setSelectedYears] = useState<string[]>([]);

    useEffect(() => {
        const loadSector = async () => {
            const data = await fetchSektor();
            setSektors(data);
        };
        loadSector();
    }, []);

    useEffect(() => {
        if (data && data.length > 0) {
            const updatedRows = data.map((item) => ({
                ...item,
                sektor_penyaluran: item.sektor_penyaluran, // Ensure dropdown gets the correct value
            }));
            setRows(updatedRows);

            // Update selectedYears based on initial data
            const initialYears = data.map((row: any) => row.tahunPenyaluran);
            setSelectedYears(initialYears);
        }
    }, [data]);

    // Handle change for each input field
    const handleChange = useCallback(
        (index: number, field: string) => (value: string | number | any) => {
            const updatedRows = [...rows];
            updatedRows[index] = {
                ...updatedRows[index], // Preserve the existing fields, including `id`
                [field]: value, // Update the specific field being edited
            };

            // If the field is 'tahunPenyaluran', update selectedYears array
            if (field === "tahunPenyaluran") {
                const updatedSelectedYears = [...selectedYears];
                updatedSelectedYears[index] = value;
                setSelectedYears(updatedSelectedYears);
            }

            setRows(updatedRows);
        },
        [rows],
    );

    // Add a new row when "Tambah Data Penyaluran" is clicked
    const handleAddRow = () => {
        setRows([
            ...rows,
            {
                id: 0,
                active: false,
                nama_mitra_binaan: "",
                nik: "",
                alamat: "",
                jenis_usaha: "",
                nomor_telepon: "",
                sektor_penyaluran: "",
                jumlah_pembiayaan: "",
            },
        ]);
    };

    // Remove a row at a specific index
    const handleRemoveRow = (index: number) => {
        const updatedRows = rows.filter((_, i) => i !== index);
        const updatedSelectedYears = selectedYears.filter(
            (_, i) => i !== index,
        );

        setRows(updatedRows);
        setSelectedYears(updatedSelectedYears);
    };

    // Clear the values of the first row
    const handleClearFirstRow = () => {
        const updatedRows = [...rows];
        updatedRows[0] = {
            id: 0,
            active: false,
            nama_mitra_binaan: "",
            nik: "",
            alamat: "",
            nomor_telepon: "",
            jenis_usaha: "",
            sektor_penyaluran: "",
            jumlah_pembiayaan: "",
        };
        setRows(updatedRows);
    };

    // Call onDataChange when rows data changes
    useEffect(() => {
        onDataChange(rows); // Pass the updated rows to the parent
    }, [rows, onDataChange]);

    return (
        <>
            <div className="row mb-3 justify-content-end">
                <div className="col-2 text-right">
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAddRow}
                    >
                        Tambah Mitra Binaan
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
                                    <th style={{ minWidth: "100px" }}>
                                        Nama Mitra Binaan{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        NIK{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Alamat{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        No Telepon{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Jenis Usaha{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Sektor Penyaluran{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Jumlah Pembiayaan{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row, index) => (
                                    <tr key={index}>
                                        <td>
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan nama mitra binaan"
                                                name="nama_mitra_binaan"
                                                onChange={handleChange(
                                                    index,
                                                    "nama_mitra_binaan",
                                                )}
                                                value={row.nama_mitra_binaan}
                                            />
                                        </td>
                                        <td>
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan NIK"
                                                name="nik"
                                                onChange={handleChange(
                                                    index,
                                                    "nik",
                                                )}
                                                value={row.nik}
                                            />
                                        </td>
                                        <td>
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan Alamat"
                                                name="alamat"
                                                onChange={handleChange(
                                                    index,
                                                    "alamat",
                                                )}
                                                value={row.alamat}
                                            />
                                        </td>
                                        <td>
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan No Telepon"
                                                name="nomor_telepon"
                                                onChange={handleChange(
                                                    index,
                                                    "nomor_telepon",
                                                )}
                                                value={row.nomor_telepon}
                                            />
                                        </td>
                                        <td>
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan Jenis"
                                                name="jenis_usaha"
                                                onChange={handleChange(
                                                    index,
                                                    "jenis_usaha",
                                                )}
                                                value={row.jenis_usaha}
                                            />
                                        </td>
                                        <td>
                                            <SelectForm
                                                items={sektors}
                                                onChange={handleChange(
                                                    index,
                                                    "sektor_penyaluran",
                                                )}
                                                required={true}
                                                value={row.sektor_penyaluran}
                                            />
                                        </td>
                                        <td>
                                            <InputDecimalNumber
                                                name="jumlah_pembiayaan"
                                                value={row.jumlah_pembiayaan}
                                                onChange={handleChange(
                                                    index,
                                                    "jumlah_pembiayaan",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                            />
                                        </td>
                                        <td className="text-center">
                                            {index === 0 ? (
                                                <button
                                                    type="button"
                                                    className="btn btn-danger"
                                                    onClick={
                                                        handleClearFirstRow
                                                    }
                                                >
                                                    <i className="fa fa-trash-o"></i>
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="btn btn-danger"
                                                    onClick={() =>
                                                        handleRemoveRow(index)
                                                    }
                                                >
                                                    <i className="fa fa-trash-o"></i>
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
