import React, { useState, useEffect, useCallback } from "react";
import { YearList } from "@/Enums/YearList";
import InputDecimalNumber from "../../Table/LembagaPenyalur/InputFormDecimal";
import SelectForm from "../../Table/LembagaPenyalur/SelectForm";
import Select from "react-dropdown-select";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import Axios from "axios";
import InputForm from "./InputForms";
import ModalTable from "../../ModalAno/Modal";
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
}

const Table = ({ data = [], onDataChange }: TableProps) => {
    const [rows, setRows] = useState([
        {
            id: 0,
            active: false,
            nama_mitra_binaan: "",
            nik: "",
            alamat:"",
            nomor_telepon: "",
            jenis_usaha: "",
            sektor_penyaluran: "",
            jumlah_pembiayaan: "",
        },
    ]);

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
        (index: number, field: string) => (value: string | number | any) => {
            const updatedRows = [...rows];
            updatedRows[index][field] = value;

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
                alamat:"",
                jenis_usaha: "",
                nomor_telepon: "",
                sektor_penyaluran: "",
                jumlah_pembiayaan: "",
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
            nama_mitra_binaan: "",
            nik: "",
            alamat:"",
            nomor_telepon: "",
            jenis_usaha: "",
            sektor_penyaluran: "",
            jumlah_pembiayaan: "",
            // provinsiPenyaluran: [],
            // wilayahPenyaluran: [],
        };
        setRows(updatedRows);
    };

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
    useEffect(() => {
        onDataChange(rows); // Pass the updated rows to the parent
    }, [rows, onDataChange]);

    const [isModalOpen, setModalOpen] = useState(false);

    const sampleData = [
      {
        id: 1,
        nama_mitra_binaan: "Nama Mitra Binaan 1",
        nik: "123456789",
        alamat: "Jl. Contoh Alamat 1",
        telepone: "08123456789",
        jenis_usaha: "Kuliner",
        sektor_penyaluran: "Sektor Penyalur 1",
      },
      {
        id: 2,
        nama_mitra_binaan: "Nama Mitra Binaan 2",
        nik: "987654321",
        alamat: "Jl. Contoh Alamat 2",
        telepone: "08129876543",
        jenis_usaha: "Retail",
        sektor_penyaluran: "Sektor Penyalur 2",
      },
      // Add more rows here
    ];
    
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
                    <button
                        className="btn btn-primary"
                        onClick={() => setModalOpen(true)}
                    >
                        Show Modal
                    </button>
                    <ModalTable
                        title="List Mitra Binaan"
                        isOpen={isModalOpen}
                        onClose={() => setModalOpen(false)}
                        data={sampleData}
                    />
                        <table
                            className="table table-bordered mb-0"
                            style={{ tableLayout: "auto" }}
                        >
                            <thead className="text-center">
                                <tr>
                                    <th>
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
                                                // required={true}
                                                // errorMessage={errors.nama_mitra_binaan}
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
                                            // required={true}
                                            // errorMessage={errors.nik}
                                        />
                                        </td>
                                        <td>
                                            <InputForm
                                            type="text"
                                            placeholder="Masukkan NIK"
                                            name="alamat"
                                            onChange={handleChange(
                                                index,
                                                "alamat",
                                            )}
                                            value={row.alamat}
                                            // required={true}
                                            // errorMessage={errors.alamat"}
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
                                            // required={true}
                                            // errorMessage={errors.nomor_telepone}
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
                                            // required={true}
                                            // errorMessage={errors.jenis_usaha}
                                        />
                                        </td>
                                        <td>

                                        <SelectForm
                                            // label="File Assessment"
                                            items={sektors}
                                            onChange={handleChange(
                                                index,
                                                "sektor_penyaluran",
                                            )}
                                            required={true}
                                            value={row.sektor_penyaluran}
                                            // errorMessage={errors.file_assessment}
                                        />
                                            {/* <InputForm
                                            type="text"
                                            placeholder="Masukkan Sektor Penyaluran"
                                            name="sektor_penyaluran"
                                            onChange={handleChange(
                                                index,
                                                "sektor_penyaluran",
                                            )}
                                            value={row.sektor_penyaluran}
                                            // required={true}
                                            // errorMessage={errors.sektor_penyaluran}
                                        /> */}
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
