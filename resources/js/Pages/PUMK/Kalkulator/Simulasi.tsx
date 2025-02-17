import React, { useState, useCallback, useEffect } from "react";
import MainPUMK from "@/Layouts/MainPUMK";
import FormSimulasi from "@/Components/PUMK/Components/Forms/Kalkulator/FormSimulasi";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import SelectBox from "@/Components/PUMK/Components/Inputs/SelectBox";
import Axios from "axios";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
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
    const [errorMessageInstitution, setErrorMessageInstitution] =
        useState<string>("");
    const [selectedStartYear, setSelectedStartYear] = useState<string | number>(
        "",
    );
    const [selectedEndYear, setSelectedEndYear] = useState<string | number>("");
    const { props } = usePage();
    const lembaga_penyalur = props.lembaga_penyalur;
    const is_view = props.is_view;
    const [lembagaPenyalurList, setLembagaPenyalurList] = useState<DataItem[]>(
        [],
    );
    const [validationYear, setValidationYear] = React.useState("");
    const [isModalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const institutionListResponse = await Axios.get(
                    `${EndPointRoutePumk.LembagaPenyalurListData}`,
                );

                const institutionListData = institutionListResponse.data.map(
                    (item) => ({
                        label: item.nama_lembaga_penyalur, // Convert value to a number
                        value: item.id, // Convert value to a number
                    }),
                );

                setLembagaPenyalurList(institutionListData);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
        if (lembaga_penyalur) {
            setSelectedInstitution(lembaga_penyalur["id"]);
        }
    }, []);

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

    return (
        <MainPUMK
            header="Kalkulator Ekonomi"
            title={
                is_view
                    ? "Simulasi Kalkulator Ekonomi"
                    : "Data Kalkulator Ekonomi"
            }
            secondTitle={
                is_view
                    ? ""
                    : [
                          "Lihat Detil Kalkulator Ekonomi",
                          "Simulasi Kalkulator Ekonomi",
                      ]
            }
            titleLinks={
                is_view
                    ? []
                    : [
                          `${RoutePUMK.Kalkulator}`,
                          `${RoutePUMK.KalkulatorDetail}/${lembaga_penyalur["id"]}`,
                      ]
            }
            hasSecondTitle={is_view ? false : true}
        >
            <CardForm formTitle="Simulasi Kalkulator Ekonomi">
                <div className="row d-flex justify-content-between align-items-center">
                    <div className="col-6">
                        {is_view ? (
                            <div>
                                <label
                                    htmlFor="institution-select"
                                    className="form-label"
                                >
                                    <span className="text-primary-pumk fs-8">
                                        Nama Lembaga Penyalur
                                    </span>
                                    <span style={{ color: "red" }}> *</span>
                                </label>
                                <SelectBox
                                    items={lembagaPenyalurList}
                                    onChange={(value) => {
                                        setSelectedInstitution(value);
                                        setErrorMessageInstitution("");
                                    }}
                                    defaultValue={selectedInstitution}
                                    placeholderOptions={
                                        "Pilih Lembaga Penyalur"
                                    }
                                    showError={errorMessageInstitution}
                                    addStyle={{ borderRadius: "8px" }}
                                />
                            </div>
                        ) : (
                            <div className="form-group">
                                <InputForm
                                    name="lembaga_penyalur"
                                    label="Nama Lembaga Penyalur"
                                    value={
                                        lembaga_penyalur[
                                            "nama_lembaga_penyalur"
                                        ]
                                    }
                                    errorMessage=""
                                    readOnly={true}
                                ></InputForm>
                            </div>
                        )}
                    </div>
                    <div className="col-2">
                        {!is_view && (
                            <div>
                                <div className="form-group text-right">
                                    <button
                                        type="button"
                                        className={`btn btn-primary-pumk fs-8`}
                                        style={{
                                            borderRadius: "8px",
                                            minWidth: "120px",
                                            minHeight: "40px",
                                        }}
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
                        )}
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <FormSimulasi
                            selectedInstitution={selectedInstitution}
                            setSelectedStartYear={setSelectedStartYear}
                            setSelectedEndYear={setSelectedEndYear}
                            setErrorMessage={setErrorMessageInstitution}
                        ></FormSimulasi>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Simulasi;
