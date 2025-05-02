import React, { useState, useEffect, useCallback, useRef } from "react";
import InputDecimalNumber from "../Table/LembagaPenyalur/InputFormDecimal";
import InputForm from "./MitraBinaan/InputForms";

interface TableProps {
    data?: any; // Optional prop to pass pre-existing data
    onDataChange: (data: any[]) => void;
    header?: any;
    generate?: boolean;
}

const Table = ({ data = [], onDataChange, header, generate }: TableProps) => {
    const [rows, setRows] = useState([
        {
            id: 0,
            active: false,
            angsuran_ke: 1,
            bulan: "",
            pokok: 0,
            bunga: 0,
            nilai_angsuran_per_bulan: 0,
            jasa_admin_porsi_BUMN: 0,
            jasa_admin_porsi_BAV_PMVD: 0,
            total_bayar_ke_SMI: 0,
            sisa_pokok: 0,
        },
    ]);

    const [selectedYears, setSelectedYears] = useState<string[]>([]);

    useEffect(() => {
        if (data && data.length > 0) {
            setRows(data);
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

            setRows(updatedRows);
        },
        [rows],
    );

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
            angsuran_ke: 1,
            bulan: "",
            pokok: 0,
            bunga: 0,
            nilai_angsuran_per_bulan: 0,
            jasa_admin_porsi_BUMN: 0,
            jasa_admin_porsi_BAV_PMVD: 0,
            total_bayar_ke_SMI: 0,
            sisa_pokok: 0,
        };
        setRows(updatedRows);
    };

    // Call onDataChange when rows data changes
    useEffect(() => {
        onDataChange(rows);
    }, [rows, onDataChange]);

    return (
        <>
            <div className="mb-1">
                <div className="text-left fs-9 fw-bold">
                    <i>(Dalam rupiah)</i>
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="">
                        <table
                            className="table table-bordered mb-0"
                            style={{ tableLayout: "auto" }}
                        >
                            <thead className="text-center text-primary-pumk fs-8">
                                <tr>
                                    <th>
                                        Angsuran
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Bulan
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Pokok
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Bunga
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Angsuran
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Jasa Admin PT SMI
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Jasa Admin Penyalur
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Nilai Pembayaran
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Sisa Pokok
                                        <span className="text-danger">*</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row, index) => (
                                    <tr key={index}>
                                        <td className="align-middle">
                                            <InputForm
                                                type="text"
                                                name="angsuran_ke"
                                                onChange={handleChange(
                                                    index,
                                                    "angsuran_ke",
                                                )}
                                                value={row.angsuran_ke || ""}
                                                className="text-center"
                                                readOnly
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan Nama Bulan"
                                                name="bulan"
                                                onChange={handleChange(
                                                    index,
                                                    "bulan",
                                                )}
                                                value={row.bulan || ""}
                                                readOnly={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                type="text"
                                                placeholder="Pokok"
                                                name="pokok"
                                                onChange={handleChange(
                                                    index,
                                                    "pokok",
                                                )}
                                                value={row.pokok || 0}
                                                readOnly={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                type="text"
                                                placeholder="Bunga"
                                                name="bunga"
                                                onChange={handleChange(
                                                    index,
                                                    "bunga",
                                                )}
                                                value={row.bunga || 0}
                                                readOnly={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                placeholder="Angsuran"
                                                name="nilai_angsuran_per_bulan"
                                                onChange={handleChange(
                                                    index,
                                                    "nilai_angsuran_per_bulan",
                                                )}
                                                value={
                                                    row.nilai_angsuran_per_bulan ||
                                                    0
                                                }
                                                readOnly={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                name="jasa_admin_porsi_BUMN"
                                                value={
                                                    row.jasa_admin_porsi_BUMN ||
                                                    0
                                                }
                                                onChange={handleChange(
                                                    index,
                                                    "jasa_admin_porsi_BUMN",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                                readOnly={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                name="jasa_admin_porsi_BAV_PMVD"
                                                value={
                                                    row.jasa_admin_porsi_BAV_PMVD ||
                                                    0
                                                }
                                                onChange={handleChange(
                                                    index,
                                                    "jasa_admin_porsi_BAV_PMVD",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                                readOnly={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                name="total_bayar_ke_SMI"
                                                value={
                                                    row.total_bayar_ke_SMI || 0
                                                }
                                                onChange={handleChange(
                                                    index,
                                                    "total_bayar_ke_SMI",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                                readOnly={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                name="sisa_pokok"
                                                value={row.sisa_pokok || 0}
                                                onChange={handleChange(
                                                    index,
                                                    "sisa_pokok",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                                readOnly={true}
                                            />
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
