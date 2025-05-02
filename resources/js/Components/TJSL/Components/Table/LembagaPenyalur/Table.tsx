import React, { useState, useEffect, useCallback } from "react";
import { YearList } from "@/Enums/YearList";
import InputDecimalNumber from "./InputFormDecimal";
import SelectForm from "./SelectForm";
// import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import Select from "react-dropdown-select";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import Axios from "axios";
import "../../../../../../css/custom-dropdown.css";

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
                <div className="col-3 text-right">
                    <button
                        type="button"
                        className="btn btn-outline-primary-pumk"
                        style={{
                            margin: "0.3em",
                            borderRadius: "8px",
                            fontSize: "14px",
                            padding: "0.56em",
                        }}
                        onClick={handleAddRow}
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M9 0.875C7.39303 0.875 5.82214 1.35152 4.486 2.24431C3.14985 3.1371 2.10844 4.40605 1.49348 5.8907C0.87852 7.37535 0.717618 9.00901 1.03112 10.5851C1.34463 12.1612 2.11846 13.6089 3.25476 14.7452C4.39106 15.8815 5.8388 16.6554 7.4149 16.9689C8.99099 17.2824 10.6247 17.1215 12.1093 16.5065C13.594 15.8916 14.8629 14.8502 15.7557 13.514C16.6485 12.1779 17.125 10.607 17.125 9C17.1227 6.84581 16.266 4.78051 14.7427 3.25727C13.2195 1.73403 11.1542 0.877275 9 0.875ZM9 15.875C7.64026 15.875 6.31105 15.4718 5.18046 14.7164C4.04987 13.9609 3.16868 12.8872 2.64833 11.6309C2.12798 10.3747 1.99183 8.99237 2.2571 7.65875C2.52238 6.32513 3.17716 5.10013 4.13864 4.13864C5.10013 3.17716 6.32514 2.52237 7.65876 2.2571C8.99238 1.99183 10.3747 2.12798 11.631 2.64833C12.8872 3.16868 13.9609 4.04987 14.7164 5.18045C15.4718 6.31104 15.875 7.64025 15.875 9C15.8729 10.8227 15.1479 12.5702 13.8591 13.8591C12.5702 15.1479 10.8227 15.8729 9 15.875ZM12.75 9C12.75 9.16576 12.6842 9.32473 12.5669 9.44194C12.4497 9.55915 12.2908 9.625 12.125 9.625H9.625V12.125C9.625 12.2908 9.55916 12.4497 9.44195 12.5669C9.32474 12.6842 9.16576 12.75 9 12.75C8.83424 12.75 8.67527 12.6842 8.55806 12.5669C8.44085 12.4497 8.375 12.2908 8.375 12.125V9.625H5.875C5.70924 9.625 5.55027 9.55915 5.43306 9.44194C5.31585 9.32473 5.25 9.16576 5.25 9C5.25 8.83424 5.31585 8.67527 5.43306 8.55806C5.55027 8.44085 5.70924 8.375 5.875 8.375H8.375V5.875C8.375 5.70924 8.44085 5.55027 8.55806 5.43306C8.67527 5.31585 8.83424 5.25 9 5.25C9.16576 5.25 9.32474 5.31585 9.44195 5.43306C9.55916 5.55027 9.625 5.70924 9.625 5.875V8.375H12.125C12.2908 8.375 12.4497 8.44085 12.5669 8.55806C12.6842 8.67527 12.75 8.83424 12.75 9Z"
                                fill="#016A4B"
                            />
                        </svg>{" "}
                        Tambah Data Penyaluran
                    </button>
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <table className="table table-bordered mb-0">
                            <thead className="text-center text-primary-pumk fs-8">
                                <tr>
                                    <th>
                                        Tahun Penyaluran{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Jumlah Anggaran (Rp){" "}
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
                                        <td className="align-middle">
                                            <SelectForm
                                                items={YearList}
                                                onChange={handleChange(
                                                    index,
                                                    "tahunPenyaluran",
                                                )}
                                                required={true}
                                                value={row.tahunPenyaluran}
                                                disabledValues={selectedYears}
                                                placeholder="Pilih tahun penyaluran"
                                                addClass="m-0"
                                                disabled={row.active}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                name="jumlah_anggaran_pumk"
                                                value={row.jumlahAnggaran}
                                                onChange={handleChange(
                                                    index,
                                                    "jumlahAnggaran",
                                                )}
                                                placeholder="Masukan jumlah anggaran"
                                                validateNumber={false}
                                                addClass="m-0"
                                                disabled={row.active}
                                            />
                                        </td>
                                        <td className="align-middle">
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
                                                placeholder="Pilih provinsi penyaluran"
                                                color="#E3EDFF"
                                                style={{
                                                    borderRadius: "8px",
                                                    color: "#000",
                                                    opacity: row.active
                                                        ? "0.8"
                                                        : "1",
                                                    backgroundColor: row.active
                                                        ? "#e9ecef"
                                                        : "#fff",
                                                }}
                                                className={`px-2 fs-8`}
                                                disabled={row.active}
                                            />
                                        </td>
                                        <td className="align-middle">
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
                                                placeholder="Pilih wilayah penyaluran"
                                                disabled={
                                                    row.provinsiPenyaluran
                                                        .length === 0 ||
                                                    row.active
                                                }
                                                color="#E3EDFF"
                                                style={{
                                                    borderRadius: "8px",
                                                    opacity: row.active
                                                        ? "0.8"
                                                        : "1",
                                                    backgroundColor: row.active
                                                        ? "#e9ecef"
                                                        : "#fff",
                                                }}
                                                className={`px-2 fs-8`}
                                            />
                                        </td>
                                        <td className="text-center align-middle fs-6">
                                            {rows.length === 1 || row.active ? (
                                                <i
                                                    className="fa fa-trash-o"
                                                    style={{
                                                        color: "#C6C6C6",
                                                    }}
                                                ></i>
                                            ) : (
                                                <i
                                                    className="fa fa-trash-o"
                                                    onClick={() =>
                                                        handleRemoveRow(index)
                                                    }
                                                    style={{
                                                        cursor: "pointer",
                                                        color: "#E7242A",
                                                    }}
                                                ></i>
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
