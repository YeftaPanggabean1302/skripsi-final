import React, { useState, useEffect, useCallback, useRef } from "react";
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
    data?: any[]; // Optional prop to pass pre-existing data
    onDataChange: (data: any[]) => void;
    header?:any
}

const Table = ({ data = [], onDataChange, header }: TableProps) => {
console.log(data);
    const [rows, setRows] = useState([
        {
            id: 0,
            active: false,
            angsuran_ke: "",
            bulan: "",
            pokok:"",
            bunga: "",
            nilai_angsuran_per_bulan: "",
            jasa_admin_porsi_BUMN: "",
            jasa_admin_porsi_BAV_PMVD: "",
            total_bayar_ke_SMI: "",
            sisa_pokok: "",
        },
    ]);
    // console.log(data);

    // useEffect(() => {
    //     // Update rows only if data changes and rows differ
    //     if (data.length > 0 && JSON.stringify(data) !== JSON.stringify(rows)) {
    //         setRows(data);
    //     }
    // }, [data, rows]);

    const [sektors, setSektors] = useState<any[]>([]);
    // const [wilayahOptions, setWilayahOptions] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [selectedYears, setSelectedYears] = useState<string[]>([]);

    // Fetch Provinsi options when component mounts
    // useEffect(() => {
    //     const loadProvinsi = async () => {
    //         const data = await fetchProvinsi();
    //         setProvinsiOptions(data);
    //     };

    //     loadProvinsi();
    // }, []);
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
        // console.log(rows.length);
        if (rows.length === 1 && data.length > 0) {
            setRows(data); // Set rows only if they are empty
        }
    }, [data, rows]);
    
    
    // useEffect(() => {
    //     if (data && data.length > 0) {
    //         setRows(data);
    //         // Update selectedYears based on initial data
    //         const initialYears = data.map((row: any) => row.tahunPenyaluran);
    //         setSelectedYears(initialYears);
    //     }
    // }, [data]);

    // Handle change for each input field
    const handleChange = useCallback(
        // (index: number, field: string) => (value: string | number | any) => {
        //     const updatedRows = [...rows];
        //     updatedRows[index][field] = value;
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
                pokok:"",
                nilai_angsuran_per_bulan: "",
                bunga: "",
                jasa_admin_porsi_BUMN: "",
                jasa_admin_porsi_BAV_PMVD: "",
                total_bayar_ke_SMI: "",
                sisa_pokok: "",
                // provinsiPenyaluran: [],
                // wilayahPenyaluran: [],
            },
        ]);
        // setSelectedYears([...selectedYears, ""]);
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
            pokok:"",
            bunga: "",
            nilai_angsuran_per_bulan: "",
            jasa_admin_porsi_BUMN: "",
            jasa_admin_porsi_BAV_PMVD: "",
            total_bayar_ke_SMI: "",
            sisa_pokok: "",
            // provinsiPenyaluran: [],
            // wilayahPenyaluran: [],
        };
        setRows(updatedRows);
    };

    useEffect(() => {
        onDataChange(rows); // Pass the updated rows to the parent
    }, [rows, onDataChange]);  

    // Fetch wilayah options based on provinsi selection
    // Handle the province selection change for multiple selections
    // const handleProvinsiChange = useCallback(
    //     async (index: number, selectedProvinces: any[]) => {
    //         const updatedRows = [...rows];
    //         updatedRows[index].provinsiPenyaluran = selectedProvinces;

    //         // Reset wilayah options for this row
    //         const previousWilayahSelection =
    //             updatedRows[index].wilayahPenyaluran;

    //         // Extract the province IDs for all selected provinces
    //         const provinsiIds = selectedProvinces.map(
    //             (provinsi: any) => provinsi.province,
    //         );

    //         try {
    //             // Fetch all wilayah for the selected provinces in one request
    //             const wilayahData = await fetchWilayahByProvinsi(provinsiIds);

    //             // Update the row with the fetched wilayah options
    //             setWilayahOptions(wilayahData);

    //             // Filter previously selected wilayah that are no longer available
    //             const validWilayahSelection = previousWilayahSelection.filter(
    //                 (wilayah: any) =>
    //                     wilayahData.some(
    //                         (validWilayah: any) =>
    //                             validWilayah.city === wilayah.city,
    //                     ),
    //             );

    //             // Update the row with the valid wilayah options
    //             updatedRows[index].wilayahPenyaluran = validWilayahSelection;

    //             setRows(updatedRows);
    //         } catch (error) {
    //             console.error("Error fetching wilayah data:", error);
    //             setError("Failed to load wilayah data");
    //         }
    //     },
    //     [rows],
    // );

    // Call onDataChange when rows data changes
  
    
    return (
        <>
            <div className="row mb-3 mt-3 justify-content-end">
                <div className="col-6 text-right">
                    {/* <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAddRow}
                    >
                        Download Template
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary mx-3"
                        onClick={handleAddRow}
                    >
                        Import
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAddRow}
                    >
                        Export
                    </button> */}
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="">
                        <table
                            className="table table-bordered mb-0"
                            style={{ tableLayout: "auto" }}
                        >
                            <thead className="text-center">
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
                                        Nilai Pembayaran ke SMI (Rp){" "}
                                        <span className="text-danger">*</span>
                                    </th>
                                    <th>
                                        Sisa Pokok (Rp){" "}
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
                                                name="angsuran_ke"
                                                onChange={handleChange(
                                                    index,
                                                    "angsuran_ke",
                                                )}
                                                value={row.angsuran_ke}
                                                // required={true}
                                                // errorMessage={errors.angsuran_ke}
                                            />
                                        </td>
                                        <td>
                                            <InputForm
                                            type="text"
                                            placeholder="Masukkan NIK"
                                            name="bulan"
                                            onChange={handleChange(
                                                index,
                                                "bulan",
                                            )}
                                            value={row.bulan}
                                            // required={true}
                                            // errorMessage={errors.bulan}
                                        />
                                        </td>
                                        <td>
                                            <InputForm
                                            type="text"
                                            placeholder="Masukkan NIK"
                                            name="pokok"
                                            onChange={handleChange(
                                                index,
                                                "pokok",
                                            )}
                                            value={row.pokok}
                                            // required={true}
                                            // errorMessage={errors.pokok"}
                                        />
                                        </td>
                                        <td>
                                            <InputForm
                                            type="text"
                                            placeholder="Masukkan No Telepon"
                                            name="bunga"
                                            onChange={handleChange(
                                                index,
                                                "bunga",
                                            )}
                                            value={row.bunga}
                                            // required={true}
                                            // errorMessage={errors.nomor_telepone}
                                        />
                                        </td>
                                        <td>
                                            <InputForm
                                            type="text"
                                            placeholder="Masukkan Jenis"
                                            name="nilai_angsuran_per_bulan"
                                            onChange={handleChange(
                                                index,
                                                "nilai_angsuran_per_bulan",
                                            )}
                                            value={row.nilai_angsuran_per_bulan}
                                            // required={true}
                                            // errorMessage={errors.angsuran}
                                        />
                                        </td>
                                        <td>

                                        <InputDecimalNumber
                                            name="jasa_admin_porsi_BUMN"
                                            value={row.jasa_admin_porsi_BUMN}
                                            onChange={handleChange(
                                                index,
                                                "jasa_admin_porsi_BUMN",
                                            )}
                                            placeholder="Masukkan jumlah pembiayaan"
                                            required={true}
                                        />
                                            {/* <InputForm
                                            type="text"
                                            placeholder="Masukkan Sektor Penyaluran"
                                            name="porsi_bumn"
                                            onChange={handleChange(
                                                index,
                                                "porsi_bumn",
                                            )}
                                            value={row.porsi_bumn}
                                            // required={true}
                                            // errorMessage={errors.porsi_bumn}
                                        /> */}
                                        </td>
                                        <td>
                                            <InputDecimalNumber
                                                name="jasa_admin_porsi_BAV_PMVD"
                                                value={row.jasa_admin_porsi_BAV_PMVD}
                                                onChange={handleChange(
                                                    index,
                                                    "jasa_admin_porsi_BAV_PMVD",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                            />
                                        </td>
                                        <td>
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
                                        {/* <td>
                                            <InputDecimalNumber
                                                name="porsi_bav_pmvd"
                                                value={row.porsi_bav_pmvd}
                                                onChange={handleChange(
                                                    index,
                                                    "porsi_bav_pmvd",
                                                )}
                                                placeholder="Masukkan jumlah pembiayaan"
                                                required={true}
                                            />
                                        </td> */}
                                        <td>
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
                                        {/* <td>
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
                                        </td> */}
                                        {/* <td>
                                            <Select
                                                multi
                                                options={wilayahOptions}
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
                                        </td> */}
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
