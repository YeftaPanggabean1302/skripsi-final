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
import ModalExport from "@/Components/PUMK/Components/Modal/ModalExport";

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
    const [isModalOpen, setModalOpen] = useState(false);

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
                <div className="row d-flex justify-content-between align-items-center p-3">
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
                    <div className="col-2">
                        <div className="form-group text-right">
                            <button
                                className="btn btn-success"
                                onClick={() => setModalOpen(true)}
                            >
                                Export
                            </button>
                        </div>
                        <ModalExport
                            title="Export Data"
                            isOpen={isModalOpen}
                            selectedInstitution={selectedInstitution}
                            startYear={selectedStartYear}
                            endYear={selectedEndYear}
                            onClose={() => setModalOpen(false)}
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <FormSimulasi
                            selectedInstitution={selectedInstitution}
                            setSelectedStartYear={setSelectedStartYear}
                            setSelectedEndYear={setSelectedEndYear}
                        ></FormSimulasi>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Simulasi;
