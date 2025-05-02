import { toCurrency } from "@/Utils/utils";
import React, { useEffect, useState } from "react";
import SelectBox from "../Inputs/SelectBox";
import Axios from "axios";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { YearList } from "@/Enums/YearList";
import GenerateButton from "../ButtonsAno/GenerateButton";
import Swal from "sweetalert2";

interface ModalExportProps {
    title: string;
    isOpen: boolean;
    selectedInstitution;
    startYear?;
    endYear?;
    onClose: () => void;
}

const ModalExport: React.FC<ModalExportProps> = ({
    title,
    isOpen,
    selectedInstitution,
    startYear,
    endYear,
    onClose,
}) => {
    const [selectedStartYear, setSelectedStartYear] = useState<string | number>(
        "",
    );
    const [selectedEndYear, setSelectedEndYear] = useState<string | number>("");
    const [validationYear, setValidationYear] = React.useState("");
    const [yearTypes, setYearTypes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [yearFilterList, setYearFilterList] = useState<[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const yearFilterListResponse = await Axios.get(
                    `${EndPointRoutePumk.KalkulatorGetYearFilter}`,
                    {
                        params: {
                            institution: selectedInstitution,
                        },
                    },
                );

                setYearFilterList(yearFilterListResponse.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, [selectedInstitution]);

    useEffect(() => {
        setSelectedStartYear(startYear ?? "");
        setSelectedEndYear(endYear ?? "");
    }, [isOpen]);

    const handleGenerateTable = async () => {
        const start = parseInt(String(selectedStartYear), 10);
        const end = parseInt(String(selectedEndYear), 10);

        if (isOpen) {
            if (start && end && start <= end) {
                const years = [];
                // const years = Array.from(
                //     { length: end - start + 1 },
                //     (_, i) => ({
                //         year: start + i,
                //         type: "Audit",
                //     }),
                // );
                for (let i = 0; i <= end - start; i++) {
                    const checkData = await Axios.get(
                        `${EndPointRoutePumk.KalkulatorCheckExportData}`,
                        {
                            params: {
                                institution: selectedInstitution,
                                yearTypes: [{ year: start + i }],
                            },
                        },
                    );
                    console.log(checkData);

                    if (checkData.data.status) {
                        years.push({
                            year: start + i,
                            type: "Audit",
                        });
                    }
                }
                setYearTypes(years);
            } else {
                Swal.fire({
                    title: "Required field!",
                    text: 'Please select valid "Tahun Awal" and "Tahun Akhir".',
                    icon: "error",
                    confirmButtonText: "OK",
                });
            }
        }
    };

    const handleTypeChange = (index, type) => {
        const updatedData = [...yearTypes];
        updatedData[index].type = type;
        setYearTypes(updatedData);
    };

    const checkExportData = async () => {
        const checkExportData = await Axios.get(
            `${EndPointRoutePumk.KalkulatorCheckExportData}`,
            {
                params: {
                    institution: selectedInstitution,
                    yearTypes: yearTypes,
                },
            },
        );

        if (!checkExportData.data.status) {
            Swal.fire({
                title:
                    "Data tahun " +
                    checkExportData.data.tahun +
                    " tidak ditemukan!",
                text: "Ini akan memengaruhi hasil perhitungan simulasi. Apakah ingin tetap meng-export data?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Ya, Tetap export data",
            }).then((result) => {
                if (result.isConfirmed) {
                    exportSimulasi();
                }
            });
        } else {
            exportSimulasi();
        }
    };

    const exportSimulasi = () => {
        setLoading(true); // Start loading

        Axios({
            url: `${EndPointRoutePumk.KalkulatorExportSimulasiData}`,
            method: "POST",
            data: {
                institution: selectedInstitution,
                yearTypes: yearTypes,
            },
            responseType: "blob", // Important for handling binary data
        })
            .then((response) => {
                // Create a link element, use it to download the file
                const url = window.URL.createObjectURL(
                    new Blob([response.data]),
                );
                const link = document.createElement("a");
                link.href = url;
                link.setAttribute("download", "data.xlsx"); // File name
                document.body.appendChild(link);
                link.click();
                link.remove();

                setLoading(false); // Stop loading
                onClose(); // Close the modal
                Swal.fire({
                    title: "Success!",
                    text: "Export Successfully!",
                    icon: "success",
                    showConfirmButton: false,
                    allowEscapeKey: false,
                    allowOutsideClick: false,
                    timer: 3000, // Show alert for 1,5 seconds
                    timerProgressBar: true,
                });
            })
            .catch((error) => {
                console.error(
                    "There was an error downloading the file!",
                    error,
                );
            });
    };

    useEffect(() => {
        setYearTypes([]);
    }, [selectedStartYear, selectedEndYear]);

    return (
        <div>
            {isOpen && (
                <div
                    className={`modal fade show d-block`}
                    tabIndex={-1}
                    role="dialog"
                >
                    <div
                        className="modal-dialog modal-dialog-scrollable"
                        id="ExportModal"
                        role="document"
                    >
                        <div
                            className="modal-content"
                            style={{ borderRadius: "30px" }}
                        >
                            <div className="modal-header">
                                <h5 className="modal-title fs-8 fw-bold">
                                    {title}
                                </h5>
                                <button
                                    type="button"
                                    className="close"
                                    data-dismiss="modal"
                                    aria-label="Close"
                                    onClick={onClose}
                                >
                                    <span aria-hidden="true">&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <div className="row py-2">
                                    <div className="col">
                                        <label className="text-primary-pumk fs-8">
                                            <span>Tahun Awal</span>
                                            <span style={{ color: "red" }}>
                                                {" "}
                                                *
                                            </span>
                                        </label>
                                        <SelectBox
                                            items={yearFilterList}
                                            defaultValue={selectedStartYear}
                                            placeholderOptions={"Tahun Awal"}
                                            onChange={(value) => {
                                                setSelectedStartYear(value);
                                                if (value > selectedEndYear) {
                                                    setValidationYear(
                                                        "Tahun Awal tidak boleh lebih besar dari Tahun Akhir.",
                                                    );
                                                } else {
                                                    setValidationYear(""); // Clear message
                                                }
                                            }}
                                            // onChange={setSelectedStartYear}
                                        />
                                        {setValidationYear && (
                                            <div className="text-danger fs-10">
                                                {validationYear}
                                            </div>
                                        )}
                                    </div>
                                    &nbsp; - &nbsp;
                                    <div className="col">
                                        <label className="text-primary-pumk fs-8">
                                            <span>Tahun Akhir</span>
                                            <span style={{ color: "red" }}>
                                                {" "}
                                                *
                                            </span>
                                        </label>
                                        <SelectBox
                                            items={yearFilterList}
                                            defaultValue={selectedEndYear}
                                            placeholderOptions={"Tahun Akhir"}
                                            onChange={(value) => {
                                                setSelectedEndYear(value);
                                                if (selectedStartYear > value) {
                                                    setValidationYear(
                                                        "Tahun Awal tidak boleh lebih besar dari Tahun Akhir.",
                                                    );
                                                } else {
                                                    setValidationYear(""); // Clear message
                                                }
                                            }}
                                            // onChange={setSelectedEndYear}
                                        />
                                    </div>
                                </div>
                                <div className="row py-2">
                                    <div className="col-12 text-right">
                                        <GenerateButton
                                            btn_type="btn-outline-primary-pumk"
                                            onClick={handleGenerateTable}
                                        />
                                    </div>
                                </div>
                                {yearTypes.length > 0 && (
                                    <div>
                                        <div
                                            style={{
                                                width: "100%",
                                                border: "1px dashed #C6C6C9",
                                            }}
                                        ></div>
                                        <div
                                            className="row p-2"
                                            style={{
                                                maxHeight: "400px",
                                                overflowY: "auto",
                                            }}
                                        >
                                            <label className="fw-bold fs-8 pl-2">
                                                <span>Tabel Data Export</span>
                                            </label>
                                            <table className="table table-bordered m-2 text-center fs-8">
                                                <thead>
                                                    <tr>
                                                        <th>Tahun</th>
                                                        <th>Tipe</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {yearTypes.map(
                                                        (row, index) => (
                                                            <tr key={row.year}>
                                                                <td>
                                                                    {row.year}
                                                                </td>
                                                                <td>
                                                                    <SelectBox
                                                                        addClass="w-100"
                                                                        items={[
                                                                            {
                                                                                value: "Audit",
                                                                                label: "Audit",
                                                                            },
                                                                            {
                                                                                value: "Un-Audit",
                                                                                label: "Un-Audit",
                                                                            },
                                                                        ]}
                                                                        placeholderOptions={
                                                                            "Pilih Tipe"
                                                                        }
                                                                        onChange={(
                                                                            value,
                                                                        ) =>
                                                                            handleTypeChange(
                                                                                index,
                                                                                value,
                                                                            )
                                                                        }
                                                                    />
                                                                </td>
                                                            </tr>
                                                        ),
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="row p-2">
                                            <div className="col-12 d-flex justify-content-end">
                                                <button
                                                    // onClick={exportSimulasi}
                                                    onClick={() => {
                                                        if (
                                                            selectedStartYear >
                                                            selectedEndYear
                                                        ) {
                                                            setValidationYear(
                                                                "Tahun Awal tidak boleh lebih besar dari Tahun Akhir.",
                                                            );
                                                            return;
                                                        }
                                                        exportSimulasi();
                                                    }}
                                                    className={`btn btn-outline-primary-pumk fs-8`}
                                                    style={{
                                                        borderRadius: "8px",
                                                        minWidth: "120px",
                                                        minHeight: "40px",
                                                    }}
                                                    disabled={loading} // Disable during loading
                                                >
                                                    {loading ? (
                                                        <>
                                                            <span
                                                                className="spinner-border spinner-border-sm"
                                                                role="status"
                                                                aria-hidden="true"
                                                            ></span>{" "}
                                                            Exporting...
                                                        </>
                                                    ) : (
                                                        "Export"
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {isOpen && (
                <div
                    className="modal-backdrop fade show"
                    onClick={onClose}
                ></div>
            )}
        </div>
    );
};

export default ModalExport;
