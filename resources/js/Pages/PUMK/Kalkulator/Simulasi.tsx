import React, { useState, useCallback, useEffect } from "react";
import MainPUMK from "@/Layouts/MainPUMK";
import FormSimulasi from "@/Components/PUMK/Components/Forms/Kalkulator/FormSimulasi";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import SelectBox from "@/Components/PUMK/Components/Inputs/SelectBox";
import Axios from "axios";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import { usePage } from "@inertiajs/inertia-react";
import { YearList } from "@/Enums/YearList";

interface DataItem {
    label: string;
    value: number;
}

const Simulasi = () => {
    const [selectedInstitution, setSelectedInstitution] = useState<
        string | number
    >("");
    const [selectedStartYear, setSelectedStartYear] = useState<string | number>(
        "",
    );
    const [selectedEndYear, setSelectedEndYear] = useState<string | number>("");
    const { props } = usePage();
    const lembaga_penyalur = props.lembaga_penyalur;
    const [validationYear, setValidationYear] = React.useState("");
    // const exportSimulasi = async () => {
    //     try {
    //         const response = await Axios.post(
    //             `${EndPointRoutePumk.KalkulatorExportSimulasiData}`,
    //             {
    //                 institution: selectedInstitution,
    //                 startYear: selectedStartYear,
    //                 endYear: selectedEndYear,
    //             },

    //         );
    //     } catch (error) {
    //         console.log(error);
    //         alert("Failed to fetch data for the selected year.");
    //     }
    // };

    const exportSimulasi = () => {
        Axios({
            url: `${EndPointRoutePumk.KalkulatorExportSimulasiData}`, // Adjust the URL to match your Laravel route
            method: "POST",
            data: {
                institution: selectedInstitution,
                startYear: selectedStartYear,
                endYear: selectedEndYear,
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
            })
            .catch((error) => {
                console.error(
                    "There was an error downloading the file!",
                    error,
                );
            });
    };

    useEffect(() => {
        setSelectedInstitution(lembaga_penyalur["id"]);
    });

    return (
        <MainPUMK
            title="Kalkulator Ekonomi"
            secondTitle="Simulasi Kalkulator Ekonomi"
        >
            <CardForm formTitle="Simulasi Kalkulator Ekonomi">
                <div className="row">
                    <div className="col-3 pl-3">
                        <div className="form-group">
                            <InputForm
                                name="lembaga_penyalur"
                                label="Nama Lembaga Penyalur"
                                value={
                                    lembaga_penyalur["nama_lembaga_penyalur"]
                                }
                                errorMessage=""
                                readOnly={true}
                            ></InputForm>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-3">
                        <SelectBox
                            items={YearList}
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
                            <div
                                className="text-danger"
                                style={{ fontSize: "0.8rem" }}
                            >
                                {validationYear}
                            </div>
                        )}
                    </div>
                    &nbsp; - &nbsp;
                    <div className="col-3">
                        <SelectBox
                            items={YearList}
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
                    <div className="col-3">
                        <button
                            // onClick={exportSimulasi}
                            onClick={() => {
                                if (selectedStartYear > selectedEndYear) {
                                    setValidationYear(
                                        "Tahun Awal tidak boleh lebih besar dari Tahun Akhir.",
                                    );
                                    return;
                                }
                                exportSimulasi();
                            }}
                            className="btn btn-success mb-3"
                            // disabled={columns.length >= 3}
                        >
                            Export
                        </button>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <FormSimulasi
                            selectedInstitution={selectedInstitution}
                        ></FormSimulasi>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Simulasi;
