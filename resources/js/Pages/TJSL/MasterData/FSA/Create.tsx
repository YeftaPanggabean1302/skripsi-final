import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import InputFormNoMaxNum from "@/Components/TJSL/Components/Forms/InputFormsNoMaxNum";
import SelectRadio from "@/Components/TJSL/Components/Forms/SelectRadio";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";

interface FormState {
    proposal_id: number;
    no_proposal: string;
    diperlukan_survei: boolean;
}

interface FormSurveyAwal {
    proposal_id?: number;
    tahun: string;
    no_proposal: string;
    nama: string;
    nama_pic: string;
    tema: string;
    tanggal_fsa: string;
    jumlah_bantuan: string;
    tahapan: string;
    program_kegiatan: string;
    dokument: File[] | null;
    diperlukan_survei: boolean;
}

const Create = () => {
    const { props } = usePage();

    const [formSurveyAwal, setFormSurveyAwal] = useState<any>(null);

    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        proposal_id: 0,
        no_proposal: "",
        diperlukan_survei: false,
    });
    const [proposalList, setProposalList] = useState<any>([]);
    const [selectedProposal, setSelectedProposal] = useState<[]>(null);
    const [selectedProposalId, setSelectedProposalId] = useState<
        string | number
    >(null);

    const [formFormSurveyAwal, setFormFormSurveyAwal] =
        useState<FormSurveyAwal>({
            proposal_id: 0,
            tahun: "",
            no_proposal: "",
            nama: "",
            nama_pic: "",
            tema: "",
            tanggal_fsa: "",
            jumlah_bantuan: "",
            tahapan: "",
            program_kegiatan: "",
            dokument: null,
            diperlukan_survei: false,
        });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        proposal_id: null,
        tahun: null,
        no_proposal: null,
        nama: null,
        nama_pic: null,
        tema: null,
        tanggal_fsa: null,
        jumlah_bantuan: null,
        tahapan: null,
        program_kegiatan: null,
        dokument: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        if (key === "proposal_id") {
            setSelectedProposalId(value);
        }
        // Fix for diperlukan_survei mapping
        if (key === "diperlukan_survei") {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value === "ya" ? true : false,
            }));

            setFormFormSurveyAwal((prevState) => ({
                ...prevState,
                [key]: value === "ya" ? true : false,
            }));
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

    const handleFormSurveyAwalChange =
        (key: keyof FormSurveyAwal) => (value: any) => {
            setFormFormSurveyAwal((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        };

    useEffect(() => {
        setProposalList(props.proposals);
    }, []);

    useEffect(() => {
        handleProposalChange(selectedProposalId);
    }, [selectedProposalId]);

    const handleProposalChange = async (proposal_id) => {
        if (!proposal_id) return;

        setLoading(true);

        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.FSAGetDataProposal}`,
                { proposal_id },
            );
            const data = response.data;
            // const formSurveyAwal = response.data.formSurveyAwal;

            setFormFormSurveyAwal((prev) => ({
                ...prev,
                proposal_id: proposal_id,
                tahun: data.tahun || "",
                no_proposal: data.no_proposal || "",
                nama: data.nama || "",
                nama_pic: data.nama_pic || "",
                tema: data.tema || "",
                program_kegiatan: data.program_kegiatan || "",
                jumlah_bantuan: data.jumlah_bantuan || "",
            }));
        } catch (error) {
            // handle error
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <MainTJSL
                header="Form Screening Awal"
                title="Daftar Form Screening Awal"
                secondTitle="Tambah Baru Form Screening Awal"
                titleLinks={[RouteTJSL.FSA]}
            >
                <CardForm formTitle="Tambah Baru Form Screening Awal">
                    <div className="row justify-content-center">
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="text"
                                label="Tahun Usulan Proposal"
                                name="tahun"
                                value={formFormSurveyAwal.tahun as string}
                                readOnly
                            />
                            {errors.tahun && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Tahun Usulan Proposal" dibutuhkan.
                                </div>
                            )}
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
                                        formFormSurveyAwal.proposal_id
                                            ? [
                                                  proposalList.find(
                                                      (p) =>
                                                          String(p.id) ===
                                                          String(
                                                              formFormSurveyAwal.proposal_id,
                                                          ),
                                                  ) || {},
                                              ]
                                            : []
                                    }
                                    onChange={(selected) => {
                                        const selectedId =
                                            selected[0]?.id || null;
                                        setSelectedProposalId(selectedId);
                                    }}
                                    options={proposalList ? proposalList : []}
                                    loading={loading}
                                    clearOnBlur={true}
                                    className="px-2 text-primary-tjsl"
                                    style={{
                                        minWidth: "17vw",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        fontSize: "0.9rem",
                                    }}
                                    labelField="no_proposal"
                                    valueField="id"
                                    searchable={true}
                                    searchBy="no_proposal"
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
                            <InputFormNoMaxNum
                                type="text"
                                label="Nama Lembaga Penerima Bantuan"
                                name="nama"
                                value={formFormSurveyAwal.nama}
                                readOnly
                            />
                            {errors.nama && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Nama Lembaga Penerima Bantuan" dibutuhkan.
                                </div>
                            )}
                        </div>
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="text"
                                label="Nama PIC PT.SMI"
                                name="nama_pic"
                                value={formFormSurveyAwal.nama_pic}
                                readOnly
                            />
                            {errors.nama_pic && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Nama PIC PT.SMI" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="text"
                                label="Sektor TJSL"
                                name="sektor_tjsl"
                                value={formFormSurveyAwal.tema}
                                readOnly
                            />
                            {errors.tema && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Sektor TJSL" dibutuhkan.
                                </div>
                            )}
                        </div>
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="date"
                                label="Tanggal FSA"
                                placeholder="Pilih tanggal FSA"
                                name="tanggal_fsa"
                                onChange={handleFormSurveyAwalChange(
                                    "tanggal_fsa",
                                )}
                                value={formFormSurveyAwal.tanggal_fsa}
                                required={true}
                            />
                            {errors.tanggal_fsa && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Tanggal FSA" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputDecimalNumber
                                label="Jumlah Bantuan Diajukan"
                                name="jumlah_bantuan"
                                onChange={handleFormSurveyAwalChange(
                                    "jumlah_bantuan",
                                )}
                                readOnly={true}
                                value={formFormSurveyAwal.jumlah_bantuan}
                                required={true}
                                errorMessage={errors.jumlah_bantuan_diajukan}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                withBadge={true}
                            />
                            {errors.jumlah_bantuan && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Jumlah Bantuan Diajukan" dibutuhkan.
                                </div>
                            )}
                        </div>
                        <div className="col-6">
                            <label className="text-primary-tjsl fs-8">
                                <span>Tahapan</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih tahapan"
                                values={
                                    formFormSurveyAwal.tahapan
                                        ? [
                                              {
                                                  id: formFormSurveyAwal.tahapan,
                                                  tahapan:
                                                      formFormSurveyAwal.tahapan,
                                              },
                                          ]
                                        : []
                                }
                                onChange={(selected) => {
                                    // Ambil value tahapan dari selected[0]
                                    handleFormSurveyAwalChange("tahapan")(
                                        selected[0]?.tahapan || "",
                                    );
                                }}
                                valueField="id"
                                labelField="tahapan"
                                options={[
                                    {
                                        id: "operasi",
                                        tahapan: "Proyek Sudah Operasi",
                                    },
                                    {
                                        id: "greenfield",
                                        tahapan: "Proyek Greenfield",
                                    },
                                ]}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                                searchBy="tahapan"
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: "8px",
                                    fontSize: "0.9rem",
                                }}
                                className="px-2 text-primary-tjsl"
                            />
                            {errors.tahapan && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Tahapan" dibutuhkan
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="text"
                                label="Program Kegiatan"
                                name="program_kegiatan"
                                value={formFormSurveyAwal.program_kegiatan}
                                readOnly
                            />
                            {errors.program_kegiatan && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Program Kegiatan" dibutuhkan.
                                </div>
                            )}
                        </div>
                        <div className="col-6">
                            <FileInputForms
                                label="Dokumen FSA"
                                placeholder={"Masukan dokumen FSA"}
                                onChange={(files) =>
                                    handleFormSurveyAwalChange("dokument")(
                                        files,
                                    )
                                }
                                acceptTypes={"pdf"}
                                required={true}
                                multiple={false}
                                maxSize={10}
                            />
                            {errors.dokument && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Dokumen FSA" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-6">
                            <SelectRadio
                                name="diperlukan_survei"
                                label="Survei ?"
                                options={[
                                    { label: "Ya", value: "ya" },
                                    { label: "Tidak", value: "tidak" },
                                ]}
                                // Fix value mapping
                                value={
                                    formState.diperlukan_survei ? "ya" : "tidak"
                                }
                                onChange={handleChange("diperlukan_survei")}
                                errorMessage={errors.diperlukan_survei}
                                addClassLabel="text-primary-tjsl fs-8"
                                addClassRadioLabel="fs-9 fs-9"
                                required={true}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group">
                                <CancelButton />
                                <DraftButton
                                    data={{
                                        form: formFormSurveyAwal,
                                        status: "draft",
                                    }}
                                    url={EndPointRouteTJSL.FSAStore}
                                    addClass="ml-2 text-[#00558D]"
                                    requiredFields={["no_proposal"]}
                                    setFieldError={setFieldError}
                                    disabled={!formFormSurveyAwal.no_proposal}
                                />
                                <SubmitButton
                                    data={{
                                        form: formFormSurveyAwal,
                                        status: "selesai",
                                    }}
                                    addClass="ml-2"
                                    redirectUrl={RouteTJSL.FSA}
                                    requiredFields={[
                                        "no_proposal",
                                        "tahun",
                                        "nama",
                                        "nama_pic",
                                        "tema",
                                        "tanggal_fsa",
                                        "jumlah_bantuan",
                                        "tahapan",
                                        "program_kegiatan",
                                        "dokument",
                                    ]}
                                    url={EndPointRouteTJSL.FSAStore}
                                    setFieldError={setFieldError}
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
