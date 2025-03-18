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
            <CardForm formTitle="Simulasi Kalkulator Ekonomi" addClass="pt-0">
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
                                    addStyle={{
                                        borderRadius: "8px",
                                        cursor: "pointer",
                                    }}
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
                                        className={`btn btn-outline-primary-pumk fs-8`}
                                        style={{
                                            borderRadius: "8px",
                                            minWidth: "120px",
                                            minHeight: "40px",
                                        }}
                                        onClick={() => setModalOpen(true)}
                                    >
                                        <svg
                                            width="16"
                                            height="18"
                                            viewBox="0 0 16 18"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                fill-rule="evenodd"
                                                clip-rule="evenodd"
                                                d="M8.32427 0.667969C8.71556 0.668064 9.09435 0.805831 9.39427 1.05714L9.5026 1.1563L13.1809 4.83464C13.4576 5.11132 13.6281 5.47653 13.6626 5.8663L13.6693 6.01297V9.0013H12.0026V7.33464H8.2526C7.94187 7.33462 7.64228 7.21887 7.41225 7.00995C7.18223 6.80104 7.03827 6.51394 7.00844 6.20464L7.0026 6.08464V2.33464H2.0026V15.668H7.0026V17.3346H2.0026C1.58212 17.3348 1.17713 17.176 0.868814 16.8901C0.560496 16.6041 0.37164 16.2123 0.340104 15.793L0.335938 15.668V2.33464C0.335805 1.91416 0.49461 1.50916 0.780518 1.20085C1.06643 0.892528 1.45831 0.703672 1.8776 0.672136L2.0026 0.667969H8.32427ZM12.5918 11.0555L14.9484 13.4121C15.1047 13.5684 15.1924 13.7803 15.1924 14.0013C15.1924 14.2223 15.1047 14.4342 14.9484 14.5905L12.5918 16.9471C12.5149 17.0267 12.4229 17.0902 12.3213 17.1339C12.2196 17.1776 12.1103 17.2005 11.9996 17.2015C11.889 17.2025 11.7792 17.1814 11.6768 17.1395C11.5744 17.0976 11.4814 17.0357 11.4031 16.9575C11.3249 16.8792 11.263 16.7862 11.2211 16.6838C11.1792 16.5813 11.1581 16.4716 11.1591 16.361C11.16 16.2503 11.183 16.141 11.2267 16.0393C11.2704 15.9376 11.3338 15.8457 11.4134 15.7688L12.3476 14.8346H8.66927C8.44826 14.8346 8.2363 14.7468 8.08002 14.5906C7.92373 14.4343 7.83594 14.2223 7.83594 14.0013C7.83594 13.7803 7.92373 13.5683 8.08002 13.412C8.2363 13.2558 8.44826 13.168 8.66927 13.168H12.3476L11.4134 12.2338C11.2571 12.0775 11.1692 11.8656 11.1691 11.6445C11.169 11.4235 11.2568 11.2114 11.413 11.0551C11.5693 10.8987 11.7813 10.8108 12.0023 10.8107C12.2234 10.8106 12.4354 10.8984 12.5918 11.0546V11.0555ZM8.66927 2.67964V5.66797H11.6576L8.66927 2.67964Z"
                                                fill="#016A4B"
                                            />
                                        </svg>{" "}
                                        Export
                                    </button>
                                </div>
                                <ModalExport
                                    title="Export"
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
