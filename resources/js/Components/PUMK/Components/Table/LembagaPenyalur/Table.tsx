import React, { useState, useEffect, useCallback } from "react";
import { YearList } from "@/Enums/YearList";
import InputDecimalNumber from "./InputFormDecimal";
import SelectForm from "./SelectForm";
import Select from "react-dropdown-select";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import Axios from "axios";

// Fetch Provinsi data
const fetchProvinsi = async () => {
    try {
        const response = await Axios.post(EndPointRoutePumk.Location, {
            type: "province",
        });
        return response.data || [];
    } catch (error) {
        console.error("Error fetching provinces:", error);
        return [];
    }
};

// Fetch Wilayah data based on selected provinces
const fetchWilayahByProvinsi = async (provinsiList: string[]) => {
    try {
        const response = await Axios.post(EndPointRoutePumk.Location, {
            type: "region",
            provinceList: provinsiList,
        });
        return response.data || [];
    } catch (error) {
        console.error("Error fetching wilayah data:", error);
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
            tahunPenyaluran: "",
            jumlahAnggaran: "",
            provinsiPenyaluran: [],
            wilayahPenyaluran: [],
        },
    ]);
    const [provinsiOptions, setProvinsiOptions] = useState<any[]>([]);
    const [wilayahOptions, setWilayahOptions] = useState<any[][]>([]); // Array of arrays, one for each row
    const [selectedYears, setSelectedYears] = useState<string[]>([]);

    // Fetch Provinsi options when the component mounts
    useEffect(() => {
        const loadProvinsi = async () => {
            const data = await fetchProvinsi();
            setProvinsiOptions(data);
        };
        loadProvinsi();
    }, []);

    // Initialize rows and selectedYears if data is passed
    useEffect(() => {
        if (data && data.length > 0) {
            setRows(data);
            const initialYears = data.map((row: any) => row.tahunPenyaluran);
            setSelectedYears(initialYears);
            setWilayahOptions(data.map(() => [])); // Ensure each row starts with empty wilayahOptions
        }
    }, [data]);

    // Handle change for any input field (for tahunPenyaluran and jumlahAnggaran)
    const handleChange = useCallback(
        (index: number, field: string) => (value: string | number | any) => {
            const updatedRows = [...rows];
            updatedRows[index][field] = value;

            if (field === "tahunPenyaluran") {
                const updatedSelectedYears = [...selectedYears];
                updatedSelectedYears[index] = value;
                const filteredYears = updatedSelectedYears.filter(
                    (item) =>
                        item !== "" && item !== null && item !== undefined,
                );

                setSelectedYears(filteredYears);
            }

            setRows(updatedRows);
        },
        [rows, selectedYears],
    );

    // Add a new row when "Tambah Data Penyaluran" is clicked
    const handleAddRow = () => {
        setRows([
            ...rows,
            {
                id: 0,
                active: false,
                tahunPenyaluran: "",
                jumlahAnggaran: "",
                provinsiPenyaluran: [],
                wilayahPenyaluran: [],
            },
        ]);
        // setSelectedYears([...selectedYears, ""]);
        setWilayahOptions([...wilayahOptions, []]); // Add empty wilayah options for the new row
    };

    // Remove a row at a specific index
    const handleRemoveRow = (index: number) => {
        const updatedRows = rows.filter((_, i) => i !== index);
        const updatedSelectedYears = selectedYears.filter(
            (_, i) => i !== index,
        );
        const updatedWilayahOptions = wilayahOptions.filter(
            (_, i) => i !== index,
        );

        setRows(updatedRows);
        setSelectedYears(updatedSelectedYears);
        setWilayahOptions(updatedWilayahOptions); // Remove the row's wilayah options
    };

    // Fetch wilayah options based on selected provinces for a specific row
    const handleProvinsiChange = useCallback(
        async (index: number, selectedProvinces: any[]) => {
            const updatedRows = [...rows];
            updatedRows[index].provinsiPenyaluran = selectedProvinces;

            // Extract province IDs for the selected provinces
            const provinsiIds = selectedProvinces.map(
                (prov: any) => prov.province,
            );

            try {
                // Fetch wilayah data for the selected provinces
                const wilayahData = await fetchWilayahByProvinsi(provinsiIds);

                // Update the wilayah options for the current row
                const updatedWilayahOptions = [...wilayahOptions];
                updatedWilayahOptions[index] = wilayahData; // Update the options for this specific row

                setWilayahOptions(updatedWilayahOptions);

                // Optionally, filter out any previously selected wilayah that are no longer valid
                const validWilayahSelection = updatedRows[
                    index
                ].wilayahPenyaluran.filter((wilayah: any) =>
                    wilayahData.some(
                        (validWilayah: any) =>
                            validWilayah.city === wilayah.city,
                    ),
                );

                // Update the row with valid wilayah selections
                updatedRows[index].wilayahPenyaluran = validWilayahSelection;

                setRows(updatedRows); // Update rows with valid selections
            } catch (error) {
                console.error("Error fetching wilayah data:", error);
            }
        },
        [rows, wilayahOptions], // Ensure the state is up-to-date
    );

    // Clear the values of the first row
    const handleClearFirstRow = () => {
        const updatedRows = [...rows];
        updatedRows[0] = {
            id: 0,
            active: false,
            tahunPenyaluran: "",
            jumlahAnggaran: "",
            provinsiPenyaluran: [],
            wilayahPenyaluran: [],
        };

        const updatedSelectedYears = selectedYears.filter((_, i) => i !== 0);

        setSelectedYears(updatedSelectedYears);
        setRows(updatedRows);
    };

    // Call onDataChange when rows data changes
    useEffect(() => {
        onDataChange(rows);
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
                        Tambah Data Penyaluran
                    </button>
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <table className="table table-bordered mb-0">
                            <thead className="text-center">
                                <tr>
                                    <th>
                                        Tahun Penyaluran{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Jumlah Anggaran{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Provinsi Penyaluran{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Wilayah Penyaluran{" "}
                                        <span className="text-danger">*</span>
                                    </th>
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
                                                value={row.tahunPenyaluran}
                                                disabledValues={selectedYears}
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
                                                required={true}
                                            />
                                        </td>
                                        <td>
                                            <Select
                                                multi
                                                options={provinsiOptions}
                                                values={row.provinsiPenyaluran}
                                                onChange={(value) =>
                                                    handleProvinsiChange(
                                                        index,
                                                        value,
                                                    )
                                                }
                                                valueField="province"
                                                labelField="province"
                                                placeholder="Pilih provinsi penyaluran..."
                                            />
                                        </td>
                                        <td>
                                            <Select
                                                multi
                                                options={wilayahOptions[index]} // Correct each row to use its specific options
                                                values={row.wilayahPenyaluran}
                                                onChange={handleChange(
                                                    index,
                                                    "wilayahPenyaluran",
                                                )}
                                                valueField="city"
                                                labelField="city"
                                                placeholder="Pilih wilayah penyaluran..."
                                                disabled={
                                                    row.provinsiPenyaluran
                                                        .length === 0
                                                }
                                            />
                                        </td>
                                        <td className="text-center">
                                            {index === 0 && !row.active ? (
                                                <button
                                                    type="button"
                                                    className="btn btn-danger"
                                                    onClick={
                                                        handleClearFirstRow
                                                    }
                                                >
                                                    <i className="fa fa-trash-o"></i>
                                                </button>
                                            ) : row.active == true ? (
                                                // Show only the icon if the row is active

                                                <button
                                                    type="button"
                                                    className="btn btn-secondary"
                                                >
                                                    <i
                                                        className="fa fa-lock"
                                                        title="This row is active and cannot be removed"
                                                    ></i>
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
