import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/FPKK/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";
import TableDetail from "@/Components/TJSL/Components/Table/SPM_PUM/TableDetail";
import axios from "axios";

interface SPM_PUM {
    proposal_id?: number;
    users_pic_id?: number;
    tahun: string;
    nama_lembaga_penerima_bantuan: string;
    no_proposal: string;
    nama_file_assessment: string;
    program_kegiatan: string;
    nama_kegiatan: string;
    nama_pic: string;
    dokument: File[] | null;
    nilai_pencairan?: string | number;
    termin_pencairan?: string;
    sektor_tjsl: string;
}

const Create = () => {
    const { props } = usePage();

    const [loading, setLoading] = useState(false);
    const [proposalList, setProposalList] = useState<any>([]);
    const [selectedProposalId, setSelectedProposalId] = useState<
        string | number
    >(null);
    const [formSpmPum, setFormSpmPum] = useState<SPM_PUM>({
        proposal_id: 0,
        users_pic_id: 0,
        nama_lembaga_penerima_bantuan: "",
        tahun: "",
        no_proposal: "",
        nama_file_assessment: "",
        program_kegiatan: "",
        nama_kegiatan: "",
        nama_pic: "",
        dokument: null,
        nilai_pencairan: "",
        termin_pencairan: "",
        sektor_tjsl: "",
    });
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        proposal_id: null,
        tahun: null,
        no_proposal: null,
        nama_file_assessment: null,
        nama_kegiatan: null,
        nama_pic: null,
        dokument: null,
        nilai_pencairan: null,
        termin_pencairan: null,
        nomor_fpkk: null,
        sektor_tjsl: null,
    });
    const [terminData, setTerminData] = useState([]);
    const [numberOfTermins, setNumberOfTermins] = useState(3); // Default to 3 rows
    const [tableDetailError, setTableDetailError] = useState<string | null>(
        null,
    );

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    useEffect(() => {
        setProposalList(props.proposals || []);
        // Set terminData dari props.termin_detail jika ada
        if (
            Array.isArray(props.termin_detail) &&
            props.termin_detail.length > 0
        ) {
            setTerminData(props.termin_detail as any[]);
            setNumberOfTermins(props.termin_detail.length);
        }
    }, [props.proposals, props.termin_detail]);

    // Populate form fields when a proposal is selected
    useEffect(() => {
        if (!selectedProposalId) return;
        const selected = proposalList.find(
            (p) => String(p.value) === String(selectedProposalId),
        );
        if (selected) {
            setFormSpmPum((prev) => ({
                ...prev,
                proposal_id: selected.value,
                tahun: selected.data_tahun || "",
                no_proposal: selected.label?.split("|")[0]?.trim() || "",
                nama_lembaga_penerima_bantuan: selected.data_nama_lembaga || "",
                nama_file_assessment: selected.data_nama_assessment || "",
                program_kegiatan: selected.data_program_kegiatan || "",
                nilai_pencairan: selected.data_nilai_pencairan || "",
                termin_pencairan: selected.data_termin || "",
                sektor_tjsl: selected.data_sektor_tjsl || "",
                nama_pic: selected.data_pic_name || "",
                users_pic_id: selected.data_pic_id || 0,
            }));
            const terminCount = Number(selected.data_termin) || 0;
            setNumberOfTermins(terminCount);

            // Tambahkan ini:
            if (
                selected.data_termin_detail &&
                Array.isArray(selected.data_termin_detail)
            ) {
                setTerminData(selected.data_termin_detail);
            } else {
                setTerminData([]); // Reset jika tidak ada data termin
            }

            setErrors((prevErrors) => ({
                ...prevErrors,
                proposal_id: null,
                no_proposal: null,
            }));
        }
    }, [selectedProposalId, proposalList]);

    const handleSpmPumChange = (key: keyof SPM_PUM) => (value: any) => {
        setFormSpmPum((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };
    const handleTerminDataChange = (data) => {
        setTerminData(data);
    };
    const handleSubmit = async () => {
        const formData = new FormData();
        // Kirim data form utama
        Object.entries(formSpmPum).forEach(([key, value]) => {
            formData.append(`form[${key}]`, value ?? "");
        });

        // Kirim terminData
        terminData.forEach((row, i) => {
            formData.append(
                `terminData[${i}][tanggal_termin]`,
                row.tanggal_termin,
            );
            formData.append(`terminData[${i}][nominal]`, row.nominal);
            if (row.kwitansi instanceof File) {
                formData.append(`terminData[${i}][kwitansi]`, row.kwitansi);
            }
            if (row.invoice instanceof File) {
                formData.append(`terminData[${i}][invoice]`, row.invoice);
            }
        });

        // Submit ke backend
        await axios.post("/endpoint", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    };

    return (
        <>
            <MainTJSL
                header="SPM/PUM"
                title="Daftar SPM/PUM"
                secondTitle="Tambah Baru SPM/PUM"
                titleLinks={[RouteTJSL.SPM_PUM, RouteTJSL.CreateSPM_PUM]}
            >
                <CardForm formTitle="Tambah Baru SPM/PUM">
                    <div className="row justify-content-center">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Tahun Penyaluran"
                                name="tahun"
                                onChange={handleSpmPumChange("tahun")}
                                value={formSpmPum.tahun || ""}
                                required={true}
                                errorMessage={errors.tahun}
                                readOnly
                            />
                        </div>
                        <div className="col-6">
                            <div className="form-group mb-0">
                                <label className={`text-primary-tjsl fs-8 `}>
                                    <span>{"Nomor Proposal"}</span>
                                    <span style={{ color: "red" }}> *</span>
                                </label>
                                <Select
                                    multi={false}
                                    placeholder="Pilih nomor proposal"
                                    values={
                                        formSpmPum.proposal_id
                                            ? [
                                                  proposalList.find(
                                                      (p) =>
                                                          String(p.value) ===
                                                          String(
                                                              formSpmPum.proposal_id,
                                                          ),
                                                  ) || {},
                                              ]
                                            : []
                                    }
                                    onChange={(selected) => {
                                        const selectedId =
                                            selected[0]?.value || null;
                                        setSelectedProposalId(selectedId);
                                    }}
                                    options={proposalList ? proposalList : []}
                                    loading={loading}
                                    clearOnBlur={true}
                                    style={{
                                        minWidth: "17vw",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        fontSize: "0.9rem",
                                    }}
                                    labelField="label"
                                    valueField="value"
                                    searchable={true}
                                    searchBy="label"
                                    className={`${
                                        errors.no_proposal
                                            ? "form-control is-invalid"
                                            : ""
                                    }`}
                                />
                                {errors.no_proposal && (
                                    <div
                                        className="fs-10"
                                        style={{
                                            width: "100%",
                                            color: "#dc3545",
                                            marginTop: ".25rem",
                                            fontSize: "80%",
                                        }}
                                    >
                                        "Nomor Proposal" dibutuhkan.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nama File Assessment"
                                name="nama_file_assessment"
                                onChange={handleSpmPumChange(
                                    "nama_file_assessment",
                                )}
                                value={formSpmPum.nama_file_assessment}
                                required={true}
                                errorMessage={errors.nama_file_assessment}
                                readOnly
                            />
                        </div>

                        <div className="col-6">
                            <InputDecimalNumber
                                label="Nilai Pencairan"
                                name="nilai_pencairan"
                                onChange={handleSpmPumChange("nilai_pencairan")}
                                value={formSpmPum.nilai_pencairan || ""}
                                required={true}
                                errorMessage={errors.nilai_pencairan}
                                readOnly
                                withBadge={true}
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Program Kegiatan"
                                name="program_kegiatan"
                                onChange={handleSpmPumChange(
                                    "program_kegiatan",
                                )}
                                value={formSpmPum.program_kegiatan || ""}
                                required={true}
                                errorMessage={errors.program_kegiatan}
                                readOnly
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Sektor TJSL"
                                name="sektor_tjsl"
                                onChange={handleSpmPumChange("sektor_tjsl")}
                                value={formSpmPum.sektor_tjsl || ""}
                                required={true}
                                errorMessage={errors.sektor_tjsl}
                                readOnly
                            />
                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-6">
                            <InputForm
                                placeholder="Nama PIC"
                                type="text"
                                label="Nama PIC"
                                name="nama_pic"
                                onChange={handleSpmPumChange("nama_pic")}
                                value={formSpmPum.nama_pic || ""}
                                required={true}
                                errorMessage={errors.nama_pic}
                                readOnly
                            />
                        </div>
                    </div>
                    {formSpmPum.no_proposal && (
                        <>
                            <div
                                className="col-12 px-1 mb-1 text-center"
                                style={{
                                    overflow: "hidden",
                                    paddingLeft: "1.1em",
                                }}
                            >
                                <svg
                                    width="100%"
                                    height="1"
                                    viewBox="0.5 0 90 1.6"
                                    preserveAspectRatio="none"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <line
                                        y1="0.5"
                                        x2="100"
                                        y2="0.5"
                                        stroke="#C6C6C9"
                                        strokeDasharray="1 1"
                                    />
                                </svg>
                            </div>
                            <div className="row mt-3">
                                <div className="col-12">
                                    <TableDetail
                                        totalTermin={
                                            formSpmPum.nilai_pencairan
                                                ? Number(
                                                      formSpmPum.nilai_pencairan,
                                                  )
                                                : 0
                                        }
                                        numberOfRows={numberOfTermins}
                                        onDataChange={handleTerminDataChange}
                                        initialData={terminData}
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {/* Show error below TableDetail if exists */}

                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group">
                                <CancelButton />
                                <DraftButton
                                    data={{
                                        form: formSpmPum,
                                        status: 2, // Assuming 3 is the status for "Draft"
                                    }}
                                    url={EndPointRouteTJSL.SPM_PUMStore}
                                    addClass="ml-2"
                                    requiredFields={["no_proposal"]}
                                    setFieldError={setFieldError}
                                    disabled={formSpmPum.proposal_id === 0}
                                />
                                <SubmitButton
                                    data={{
                                        form: formSpmPum,
                                        terminData,
                                        status: 4,
                                    }}
                                    addClass="ml-2"
                                    redirectUrl={RouteTJSL.SPM_PUM}
                                    requiredFields={["no_proposal"]}
                                    url={EndPointRouteTJSL.SPM_PUMStore}
                                    setFieldError={setFieldError}
                                    onTableDetailError={setTableDetailError}
                                />
                            </div>
                        </div>
                    </div>
                </CardForm>
            </MainTJSL>
        </>
    );
};

export default Create;
