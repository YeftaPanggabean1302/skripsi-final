import React, { useState, useEffect, useCallback } from "react";
import { YearList } from "@/Enums/YearList";
import InputDecimalNumber from "../Table/LembagaPenyalur/InputFormDecimal";
// import InputDecimalNumber from "../../Table/LembagaPenyalur/InputFormDecimal";
import SelectForm from "../Table/LembagaPenyalur/SelectForm";
import Select from "react-dropdown-select";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import Axios from "axios";
import InputForm from "./MitraBinaan/InputForms";
// import ModalTable from "../../ModalAno/Modal";
// import InputForm from "../../Forms/InputForms";

const fetchSektor = async () => {
    try {
        const response = await Axios.get(EndPointRoutePumk.SektorPenyalurList, {
            // type: "province",
        });

        const data = response.data || [];

        return data;
    } catch (error) {
        console.error("Error fetching data:", error);
        return [];
    }
};

const fetchWilayahByProvinsi = async (provinsiList: string[]) => {
    try {
        // Send a batch request to fetch wilayah data for multiple provinces
        const response = await Axios.post(EndPointRoutePumk.Location, {
            type: "region",
            provinceList: provinsiList, // Pass an array of province IDs
        });

        const data = response.data || [];
        return data; // Return the response data (wilayah data for the given provinces)
    } catch (error) {
        console.error("Error fetching wilayah data:", error);
        return []; // Return an empty array in case of an error
    }
};

interface TableProps {
    data?: any; // Optional prop to pass pre-existing data
    onDataChange: (data: any[]) => void;
    header?: any;
}

const Table = ({ data = [], onDataChange, header }: TableProps) => {
    const [rows, setRows] = useState([
        {
            id: 0,
            active: false,
            angsuran_ke: "",
            bulan: "",
            pokok: "",
            bunga: "",
            nilai_angsuran_per_bulan: "",
            jasa_admin_porsi_BUMN: "",
            jasa_admin_porsi_BAV_PMVD: "",
            total_bayar_ke_SMI: "",
            sisa_pokok: "",
            jatuh_tempo: "",
        },
    ]);
    // console.log(data);
    const [sektors, setSektors] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [selectedYears, setSelectedYears] = useState<string[]>([]);

    useEffect(() => {
        const loadSektor = async () => {
            try {
                const response = await fetchSektor();
                if (Array.isArray(response.data.data)) {
                    const fetchedSektors = response.data.data.map((sektor) => ({
                        value: sektor.id,
                        label: sektor.nama_sektor_penyaluran,
                    }));
                    setSektors(fetchedSektors);
                }
            } catch (error) {
                console.error("Error fetching sektors:", error);
            }
        };

        loadSektor();
    }, []);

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
                angsuran_ke: "",
                bulan: "",
                pokok: "",
                nilai_angsuran_per_bulan: "",
                bunga: "",
                jasa_admin_porsi_BUMN: "",
                jasa_admin_porsi_BAV_PMVD: "",
                total_bayar_ke_SMI: "",
                sisa_pokok: "",
                jatuh_tempo: "",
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
            angsuran_ke: "",
            bulan: "",
            pokok: "",
            bunga: "",
            nilai_angsuran_per_bulan: "",
            jasa_admin_porsi_BUMN: "",
            jasa_admin_porsi_BAV_PMVD: "",
            total_bayar_ke_SMI: "",
            sisa_pokok: "",
            jatuh_tempo: "",
        };
        setRows(updatedRows);
    };

    // Call onDataChange when rows data changes
    useEffect(() => {
        onDataChange(rows);
    }, [rows, onDataChange]);

    return (
        <>
            <div className="row mb-3 mt-3 justify-content-end">
                <div className="col-4 text-right">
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
                        Tambah Data
                    </button>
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
                                    <th style={{ minWidth: "100px" }}>
                                        Angsuran Bulan ke-{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Bulan{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Pokok (Rp){" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Bunga {header}% (Rp){" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Angsuran (Rp){" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Jasa Admin Porsi BUMN 5%(Rp){" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Jasa Admin Porsi BAV-PMVD 95%(Rp){" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Nilai Pembayran ke SMI (Rp){" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Sisa Pokok (Rp){" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Jatuh Tempo{" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row, index) => (
                                    <tr key={index}>
                                        <td className="align-middle">
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan nama mitra binaan"
                                                name="angsuran_ke"
                                                onChange={handleChange(
                                                    index,
                                                    "angsuran_ke",
                                                )}
                                                value={row.angsuran_ke || ""}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan NIK"
                                                name="bulan"
                                                onChange={handleChange(
                                                    index,
                                                    "bulan",
                                                )}
                                                value={row.bulan || ""}
                                                // required={true}
                                                // errorMessage={errors.bulan}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan NIK"
                                                name="pokok"
                                                onChange={handleChange(
                                                    index,
                                                    "pokok",
                                                )}
                                                value={row.pokok || ""}
                                                // required={true}
                                                // errorMessage={errors.pokok"}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan No Telepon"
                                                name="bunga"
                                                onChange={handleChange(
                                                    index,
                                                    "bunga",
                                                )}
                                                value={row.bunga || ""}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputForm
                                                type="text"
                                                placeholder="Masukkan Jenis"
                                                name="nilai_angsuran_per_bulan"
                                                onChange={handleChange(
                                                    index,
                                                    "nilai_angsuran_per_bulan",
                                                )}
                                                value={
                                                    row.nilai_angsuran_per_bulan ||
                                                    ""
                                                }
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                name="jasa_admin_porsi_BUMN"
                                                value={
                                                    row.jasa_admin_porsi_BUMN
                                                }
                                                onChange={handleChange(
                                                    index,
                                                    "jasa_admin_porsi_BUMN",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                name="jasa_admin_porsi_BAV_PMVD"
                                                value={
                                                    row.jasa_admin_porsi_BAV_PMVD
                                                }
                                                onChange={handleChange(
                                                    index,
                                                    "jasa_admin_porsi_BAV_PMVD",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                name="total_bayar_ke_SMI"
                                                value={row.total_bayar_ke_SMI}
                                                onChange={handleChange(
                                                    index,
                                                    "total_bayar_ke_SMI",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputDecimalNumber
                                                name="sisa_pokok"
                                                value={row.sisa_pokok}
                                                onChange={handleChange(
                                                    index,
                                                    "sisa_pokok",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                            />
                                        </td>
                                        <td className="align-middle">
                                            <InputForm
                                                type="date"
                                                name="jatuh_tempo"
                                                value={row.jatuh_tempo}
                                                onChange={handleChange(
                                                    index,
                                                    "jatuh_tempo",
                                                )}
                                                placeholder="Masukkan jatuh tempo"
                                                required={true}
                                            />
                                        </td>
                                        <td className="text-center align-middle">
                                            {rows.length === 1 &&
                                            !row.active ? (
                                                <i
                                                    className="fa fa-trash-o"
                                                    onClick={
                                                        handleClearFirstRow
                                                    }
                                                    style={{
                                                        color: "#C6C6C6",
                                                    }}
                                                ></i>
                                            ) : (
                                                row.active != true && (
                                                    <i
                                                        className="fa fa-trash-o"
                                                        onClick={() =>
                                                            handleRemoveRow(
                                                                index,
                                                            )
                                                        }
                                                        style={{
                                                            cursor: "pointer",
                                                            color: "#E7242A",
                                                        }}
                                                    ></i>
                                                )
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
