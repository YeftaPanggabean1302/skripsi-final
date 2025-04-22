import React, { useState, useEffect, useCallback, useMemo } from "react";
import InputDecimalNumber from "../Table/LembagaPenyalur/InputFormDecimal";
import InputForm from "./MitraBinaan/InputForms";

interface Row {
    id: number;
    active: boolean;
    angsuran_ke: number;
    bulan: string;
    pokok: number;
    bunga: number;
    nilai_angsuran_per_bulan: number;
    jasa_admin_porsi_BUMN: number;
    jasa_admin_porsi_BAV_PMVD: number;
    total_bayar_ke_SMI: number;
    sisa_pokok: number;
    jatuh_tempo: string;
}

interface TableProps {
    data?: any;
    onDataChange: (data: Row[]) => void;
    header?: any;
    status?: string;
    generate?: boolean;
    onJatuhTempoChange?: (index: number, value: string) => void; // add this
}

const Table = ({
    data = [],
    onDataChange,
    header,
    status = "draft",
    generate,
    onJatuhTempoChange, // add this
}: TableProps) => {
    const [rows, setRows] = useState<Row[]>(() =>
        data.length > 0
            ? data
            : [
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
                      jatuh_tempo: "",
                  },
              ],
    );

    const [selectedYears, setSelectedYears] = useState<string[]>(() =>
        data.map((row) => row.jatuh_tempo.split("-")[0]),
    );

    useEffect(() => {
        if (data.length > 0) {
            setRows(data);
            const initialYears = data.map(
                (row) => row.jatuh_tempo.split("-")[0],
            );
            setSelectedYears(initialYears);
        }
    }, [data]);

    const handleChange = useCallback(
        (index: number, field: keyof Row) => (value: string | number) => {
            setRows((prevRows) =>
                prevRows.map((row, i) =>
                    i === index
                        ? {
                              ...row,
                              [field]: value,
                              ...(field === "jatuh_tempo" && {
                                  jatuh_tempo: value.toString(),
                              }),
                          }
                        : row,
                ),
            );

            if (field === "jatuh_tempo") {
                setSelectedYears((prevYears) =>
                    prevYears.map((year, i) =>
                        i === index ? value.toString().split("-")[0] : year,
                    ),
                );
                if (onJatuhTempoChange) {
                    onJatuhTempoChange(index, value.toString());
                }
            }
        },
        [onJatuhTempoChange],
    );

    const handleAddRow = useCallback(() => {
        setRows((prevRows) => [
            ...prevRows,
            {
                id: 0,
                active: false,
                angsuran_ke: prevRows.length + 1,
                bulan: "",
                pokok: 0,
                bunga: 0,
                nilai_angsuran_per_bulan: 0,
                jasa_admin_porsi_BUMN: 0,
                jasa_admin_porsi_BAV_PMVD: 0,
                total_bayar_ke_SMI: 0,
                sisa_pokok: 0,
                jatuh_tempo: "",
            },
        ]);
    }, []);

    const handleRemoveRow = useCallback((index: number) => {
        setRows((prevRows) => prevRows.filter((_, i) => i !== index));
        setSelectedYears((prevYears) =>
            prevYears.filter((_, i) => i !== index),
        );
    }, []);

    const handleClearFirstRow = useCallback(() => {
        setRows((prevRows) => [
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
                jatuh_tempo: "",
            },
            ...prevRows.slice(1),
        ]);
    }, []);

    useEffect(() => {
        onDataChange(rows);
    }, [rows, onDataChange]);

    const renderRows = useMemo(() => {
        return rows.map((row, index) => (
            <tr key={index}>
                <td className="align-middle">
                    <InputDecimalNumber
                        type="text"
                        name="angsuran_ke"
                        onChange={handleChange(index, "angsuran_ke")}
                        value={row.angsuran_ke}
                        readOnly={true}
                        className="text-center"
                    />
                </td>
                <td className="align-middle">
                    <InputForm
                        name="bulan"
                        placeholder="Masukkan Nama Bulan"
                        onChange={handleChange(index, "bulan")}
                        value={row.bulan}
                        readOnly={true}
                    />
                </td>
                <td className="align-middle">
                    <InputDecimalNumber
                        name="pokok"
                        onChange={handleChange(index, "pokok")}
                        value={row.pokok}
                        readOnly={true}
                    />
                </td>
                <td className="align-middle">
                    <InputDecimalNumber
                        type="text"
                        name="bunga"
                        onChange={handleChange(index, "bunga")}
                        value={row.bunga}
                        readOnly={true}
                    />
                </td>
                <td className="align-middle">
                    <InputDecimalNumber
                        placeholder="Masukkan Jenis"
                        name="nilai_angsuran_per_bulan"
                        onChange={handleChange(
                            index,
                            "nilai_angsuran_per_bulan",
                        )}
                        value={row.nilai_angsuran_per_bulan}
                        readOnly={true}
                    />
                </td>
                <td className="align-middle">
                    <InputDecimalNumber
                        name="jasa_admin_porsi_BUMN"
                        value={row.jasa_admin_porsi_BUMN}
                        onChange={handleChange(index, "jasa_admin_porsi_BUMN")}
                        placeholder="Masukkan jumlah pembiayaan"
                        required={true}
                        readOnly={true}
                    />
                </td>
                <td className="align-middle">
                    <InputDecimalNumber
                        name="jasa_admin_porsi_BAV_PMVD"
                        value={row.jasa_admin_porsi_BAV_PMVD}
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
                        value={row.total_bayar_ke_SMI}
                        onChange={handleChange(index, "total_bayar_ke_SMI")}
                        placeholder="Masukkan jumlah pembiayaan"
                        required={true}
                        readOnly={true}
                    />
                </td>
                <td className="align-middle">
                    <InputDecimalNumber
                        name="sisa_pokok"
                        value={row.sisa_pokok}
                        onChange={handleChange(index, "sisa_pokok")}
                        placeholder="Masukkan jumlah pembiayaan"
                        required={true}
                        readOnly={true}
                    />
                </td>
                <td className="align-middle">
                    <InputForm
                        type="date"
                        name="jatuh_tempo"
                        value={row.jatuh_tempo}
                        onChange={handleChange(index, "jatuh_tempo")}
                        placeholder="Masukkan jatuh tempo"
                        required={true}
                        readOnly={false}
                    />
                </td>
            </tr>
        ));
    }, [rows, handleChange, handleClearFirstRow, handleRemoveRow]);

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
                                    <th>
                                        Jatuh Tempo
                                        <span className="text-danger">*</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>{renderRows}</tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Table;
