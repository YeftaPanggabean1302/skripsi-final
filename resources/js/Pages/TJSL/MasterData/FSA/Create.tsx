import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import CardCollapse from "@/Components/TJSL/Components/Cards/CardCollapse";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import InputDecimalNumberBadge from "@/Components/TJSL/Components/Forms/InputDecimalNumberBadge";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import PenyalurLembagaPenerimaBantuanList from "@/Components/TJSL/Components/Forms/LembagaPenyalurBantuan/PenyalurLembagaPenerimaBantuanList";
import LembagaPenerimaBantuanList from "@/Components/TJSL/Components/Forms/Proposal/LembagaPenerimaBantuanList";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import SearchLdap from "@/Components/TJSL/Components/LDAP/SearchLdap";
import { FraksiList } from "@/Enums/TJSL/FraksiList";
import { KementerianList } from "@/Enums/TJSL/KementerianList";
import { KomisiList } from "@/Enums/TJSL/KomisiList";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { JSONParser } from "@amcharts/amcharts5";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";

interface FormState {
    proposal_id: number;
    no_proposal: string;
}

interface FormSurveyAwal {
    proposal_id?: number;
    tahun: string;
    no_proposal: string;
    nama: string;
    nama_pic: string;
    tema: string;
    tanggal_fsa: string;
    jumlah_bantuan_diajukan: string;
    tahapan: string;
    program_kegiatan: string;
    dokument: File[] | null;
}

const Create = () => {
    const { props } = usePage();

    const [formSurveyAwal, setFormSurveyAwal] = useState<any>(null);

    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        proposal_id: 0,
        no_proposal: "",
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
            jumlah_bantuan_diajukan: "",
            tahapan: "",
            program_kegiatan: "",
            dokument: null,
        });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        proposal_id: null,
        tahun: null,
        no_proposal: null,
        nama: null,
        nama_pic: null,
        tema: null,
        tanggal_fsa: null,
        jumlah_bantuan_diajukan: null,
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

        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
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
                header="Form Survey Awal"
                title="Daftar Form Survey Awal"
                secondTitle="Tambah Baru Form Survey Awal"
                titleLinks={[RouteTJSL.FSA]}
            >
                <CardForm formTitle="Tambah Baru Form Survey Awal">
                    <div className="row justify-content-center">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Tahun Usulan Proposal"
                                name="tahun"
                                value={formFormSurveyAwal.tahun}
                                readOnly
                                errorMessage={null}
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
                                        formFormSurveyAwal.proposal_id
                                            ? [
                                                  proposalList.find(
                                                      (p) =>
                                                          p.id ===
                                                          formFormSurveyAwal.proposal_id,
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
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nama Lembaga Penyalur Bantuan"
                                name="nama"
                                value={formFormSurveyAwal.nama}
                                readOnly
                                errorMessage={null}
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nama PIC PT.SMI"
                                name="nama_pic"
                                value={formFormSurveyAwal.nama_pic}
                                readOnly
                                errorMessage={null}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Sektor TJSL"
                                name="sektor_tjsl"
                                value={formFormSurveyAwal.tema}
                                readOnly
                                errorMessage={null}
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                type="date"
                                label="Tanggal FSA"
                                placeholder="Pilih tanggal FSA"
                                name="tanggal_fsa"
                                onChange={handleFormSurveyAwalChange(
                                    "tanggal_fsa",
                                )}
                                value={formFormSurveyAwal.tanggal_fsa}
                                required={true}
                                errorMessage={errors.tanggal_fsa}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputDecimalNumber
                                label="Jumlah Bantuan Diajukan"
                                placeholder="Masukan Jumlah Bantuan Diajukan"
                                name="jumlah_bantuan_diajukan"
                                onChange={handleFormSurveyAwalChange(
                                    "jumlah_bantuan_diajukan",
                                )}
                                value={
                                    formFormSurveyAwal.jumlah_bantuan_diajukan
                                }
                                required={true}
                                errorMessage={errors.jumlah_bantuan_diajukan}
                                addClassLabel="text-primary-pumk fs-8"
                                className="fs-9"
                                withBadge={true}
                            />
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
                                    { id: "survey", tahapan: "Survey" },
                                    { id: "verifikasi", tahapan: "Verifikasi" },
                                    { id: "realisasi", tahapan: "Realisasi" },
                                ]}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                                style={{ borderRadius: "8px" }}
                                className={`px-2 fs-9 ${
                                    errors.tahapan
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Program Kegiatan"
                                name="program_kegiatan"
                                value={formFormSurveyAwal.program_kegiatan}
                                readOnly
                                errorMessage={null}
                            />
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
                                errorMessage={errors.dokument}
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
                                    addClass="ml-2"
                                    requiredFields={[
                                        "no_proposal",
                                        "tanggal_fsa",
                                    ]}
                                    setFieldError={setFieldError}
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
                                        "jumlah_bantuan_diajukan",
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
