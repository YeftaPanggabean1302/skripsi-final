import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import SDGsSelect from "@/Components/TJSL/Components/Forms/SDGsSelect";
import InputFormNoMaxNum from "@/Components/TJSL/Components/Forms/InputFormsNoMaxNum";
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

interface Assessment {
    proposal_id?: number;
    tahun: string;
    no_proposal: string;
    tema: string;
    nama: string;
    nama_pic: string;
    tanggal_assessment: string;
    alamat_lembaga_penerima_bantuan: string;
    jumlah_bantuan: string;
    jumlah_bantuan_disetujui: number;
    termin_pencairan: number;
    program_kegiatan: string;
    memo_penyaluran_ke: string;
    dokument: File[] | null;
}

const Create = () => {
    const { props } = usePage();

    const [assessment, setFormSurveyAwal] = useState<any>(null);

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

    const [formAssessment, setFormAssessment] = useState<Assessment>({
        proposal_id: 0,
        tahun: "",
        no_proposal: "",
        nama: "",
        nama_pic: "",
        alamat_lembaga_penerima_bantuan: "",
        tema: "",
        tanggal_assessment: "",
        jumlah_bantuan: "",
        jumlah_bantuan_disetujui: null,
        termin_pencairan: null,
        memo_penyaluran_ke: null,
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
        jumlah_bantuan: null,
        jumlah_bantuan_disetujui: null,
        alamat_lembaga_penerima_bantuan: null,
        termin_pencairan: null,
        memo_penyaluran_ke: null,
        program_kegiatan: null,
        dokument: null,
        sdgs: null,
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

    const [sektorList, setSektorList] = useState<any[]>([]);
    const [selectedSektor, setSelectedSektor] = useState<any>(null);

    // Ambil data sektor dari props saat mount
    useEffect(() => {
        setProposalList(props.proposals);
        setSektorList(props.sektor_tjsl as any[]);
    }, []);

    const handleAssessmentChange = (key: keyof Assessment) => (value: any) => {
        setFormAssessment((prevState) => ({
            ...prevState,
            [key]:
                key === "tema" && typeof value === "object" ? value.id : value,
        }));
    };

    useEffect(() => {
        setProposalList(props.proposals);
    }, []);

    useEffect(() => {
        handleProposalChange(selectedProposalId);
    }, [selectedProposalId]);

    const [selectedSDGs, setSelectedSDGs] = useState<any[]>([]);

    const handleProposalChange = async (proposal_id) => {
        if (!proposal_id) return;

        setLoading(true);

        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.AssessmentGetDataProposal}`,
                { proposal_id },
            );
            const data = response.data;

            // Cari proposal yang dipilih
            const proposal = proposalList.find(
                (p) => String(p.id) === String(proposal_id),
            );
            // Pastikan field sektor di proposal sesuai, misal 'sektor_tjsl' atau 'sektor_tjsl_id'
            const sektorId =
                proposal?.sektor_tjsl ||
                proposal?.sektor_tjsl_id ||
                proposal?.tema;
            const sektor = sektorList.find(
                (s) => String(s.id) === String(sektorId),
            );

            setSelectedSektor(sektor || null);

            setFormAssessment((prev) => ({
                ...prev,
                proposal_id: proposal_id,
                tahun: data.tahun || "",
                no_proposal: data.no_proposal || "",
                nama: data.nama || "",
                nama_pic: data.nama_pic || "",
                alamat_lembaga_penerima_bantuan:
                    data.alamat_lembaga_penerima_bantuan || "",
                tema: sektor ? sektor.id : "",
                program_kegiatan: data.program_kegiatan || "",
                jumlah_bantuan: data.jumlah_bantuan || "",
            }));
        } catch (error) {
            // handle error
        } finally {
            setLoading(false);
        }
    };
    // const isDraftDisabled = !formFormSurveyAwal.no_proposal;
    console.log("sektorList: ", sektorList);
    console.log("selectedSektor: ", selectedSektor);
    return (
        <>
            <MainTJSL
                header="Assessment"
                title="Daftar Assessment"
                secondTitle="Tambah Baru Assessment"
                titleLinks={[RouteTJSL.Assessment]}
            >
                <CardForm formTitle="Tambah Baru Assessment">
                    <div className="row justify-content-center">
                        <div className="col-6">
                            <InputFormNoMaxNum
                                placeholder="Masukkan Tahun Usulan Proposal"
                                type="text"
                                label="Tahun Usulan Proposal"
                                name="tahun"
                                value={formAssessment.tahun as string}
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
                                        formAssessment.proposal_id
                                            ? [
                                                  proposalList.find(
                                                      (p) =>
                                                          String(p.id) ===
                                                          String(
                                                              formAssessment.proposal_id,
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
                                type="date"
                                label="Tanggal Assessment"
                                placeholder="Pilih tanggal Assessment"
                                name="tanggal_assessment"
                                onChange={handleAssessmentChange(
                                    "tanggal_assessment",
                                )}
                                value={formAssessment.tanggal_assessment}
                                required={true}
                            />
                            {errors.tanggal_assessment && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Tanggal Assessment" dibutuhkan.
                                </div>
                            )}
                        </div>
                        <div className="col-6">
                            <InputFormNoMaxNum
                                placeholder="Masukkan Nama Lembaga Penerima Bantuan"
                                type="text"
                                label="Nama Lembaga Penerima Bantuan"
                                name="nama"
                                value={formAssessment.nama}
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
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-12">
                            <InputFormNoMaxNum
                                placeholder="Alamat Lembaga Penerima Bantuan"
                                type="text"
                                label="Alamat Lembaga Penerima Bantuan"
                                name="alamat_lembaga_penerima_bantuan"
                                value={
                                    formAssessment.alamat_lembaga_penerima_bantuan
                                }
                                readOnly
                            />
                            {errors.alamat_lembaga_penerima_bantuan && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Alamat Lembaga Penerima Bantuan"
                                    dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <label className={`text-primary-tjsl fs-8 `}>
                                <span>{"Sektor TJSL"}</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih sektor TJSL"
                                values={selectedSektor ? [selectedSektor] : []}
                                onChange={(selected) => {
                                    setSelectedSektor(selected[0] || null);
                                    setFormAssessment((prev) => ({
                                        ...prev,
                                        tema: selected[0]?.id || null,
                                    }));
                                }}
                                options={sektorList}
                                labelField="tema"
                                valueField="id"
                                searchable={true}
                                searchBy="tema"
                                className="px-2 text-primary-tjsl"
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: "8px",
                                    fontSize: "0.9rem",
                                }}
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
                                placeholder="Masukkan Program Kegiatan"
                                type="text"
                                label="Program Kegiatan"
                                name="program_kegiatan"
                                value={formAssessment.program_kegiatan}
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
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputDecimalNumber
                                label="Jumlah Bantuan Diajukan"
                                placeholder="Masukan Jumlah Bantuan Diajukan"
                                name="jumlah_bantuan"
                                onChange={handleAssessmentChange(
                                    "jumlah_bantuan",
                                )}
                                readOnly={true}
                                value={formAssessment.jumlah_bantuan}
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
                            <InputDecimalNumber
                                label="Jumlah Bantuan Disetujui"
                                placeholder="Masukan Jumlah Bantuan Disetujui"
                                name="jumlah_bantuan_disetujui"
                                onChange={handleAssessmentChange(
                                    "jumlah_bantuan_disetujui",
                                )}
                                value={formAssessment.jumlah_bantuan_disetujui}
                                required={true}
                                errorMessage={errors.jumlah_bantuan_disetujui}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                withBadge={true}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <label className={`text-primary-tjsl fs-8 `}>
                                <span>{"Termin Pencairan"}</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih Termin Pencairan"
                                values={
                                    formAssessment.termin_pencairan
                                        ? [
                                              {
                                                  id: formAssessment.termin_pencairan,
                                                  termin_pencairan:
                                                      formAssessment.termin_pencairan,
                                              },
                                          ]
                                        : []
                                }
                                onChange={(selected) => {
                                    handleAssessmentChange("termin_pencairan")(
                                        selected[0]
                                            ? Number(
                                                  selected[0].termin_pencairan,
                                              )
                                            : null,
                                    );
                                }}
                                valueField="id"
                                labelField="termin_pencairan"
                                options={[
                                    {
                                        id: "1",
                                        termin_pencairan: "1",
                                    },
                                    {
                                        id: "2",
                                        termin_pencairan: "2",
                                    },
                                    {
                                        id: "3",
                                        termin_pencairan: "3",
                                    },
                                    {
                                        id: "4",
                                        termin_pencairan: "4",
                                    },
                                    {
                                        id: "5",
                                        termin_pencairan: "5",
                                    },
                                    {
                                        id: "6",
                                        termin_pencairan: "6",
                                    },
                                    {
                                        id: "7",
                                        termin_pencairan: "7",
                                    },
                                    {
                                        id: "8",
                                        termin_pencairan: "8",
                                    },
                                    {
                                        id: "9",
                                        termin_pencairan: "9",
                                    },
                                    {
                                        id: "10",
                                        termin_pencairan: "10",
                                    },
                                ]}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                                searchBy="termin_pencarian"
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: "8px",
                                    fontSize: "0.9rem",
                                }}
                                className="px-2 text-primary-tjsl"
                            />
                            {errors.termin_pencairan && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Termin Pencairan" dibutuhkan
                                </div>
                            )}
                        </div>

                        <div className="col-6">
                            <label className={`text-primary-tjsl fs-8 `}>
                                <span>{"SDGs"}</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <SDGsSelect
                                options={
                                    Array.isArray(props.sdgs_tjsl)
                                        ? props.sdgs_tjsl
                                        : []
                                }
                                values={selectedSDGs}
                                onChange={(values) => {
                                    setSelectedSDGs(values);
                                    setFormAssessment((prev) => ({
                                        ...prev,
                                        sdgs: values.map((v) => v.id),
                                    }));
                                }}
                                error={errors.sdgs_props}
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <label className={`text-primary-tjsl fs-8 `}>
                                <span>{"Memo Penyaluran Ke-"}</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih Memo Penyaluran"
                                values={
                                    formAssessment.memo_penyaluran_ke
                                        ? [
                                              {
                                                  id: formAssessment.memo_penyaluran_ke,
                                                  memo_penyaluran:
                                                      formAssessment.memo_penyaluran_ke,
                                              },
                                          ]
                                        : []
                                }
                                onChange={(selected) => {
                                    handleAssessmentChange(
                                        "memo_penyaluran_ke",
                                    )(selected[0]?.memo_penyaluran_ke || "");
                                }}
                                valueField="id"
                                labelField="memo_penyaluran_ke"
                                options={[
                                    {
                                        id: "1",
                                        memo_penyaluran_ke: "1",
                                    },
                                    {
                                        id: "2",
                                        memo_penyaluran_ke: "2",
                                    },
                                    {
                                        id: "3",
                                        memo_penyaluran_ke: "3",
                                    },
                                    {
                                        id: "4",
                                        memo_penyaluran_ke: "4",
                                    },
                                    {
                                        id: "5",
                                        memo_penyaluran_ke: "5",
                                    },
                                ]}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                                searchBy="memo_penyaluran_ke"
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: "8px",
                                    fontSize: "0.9rem",
                                }}
                                className="px-2 text-primary-tjsl"
                            />
                            {errors.memo_penyaluran_ke && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Memo Penyaluran" dibutuhkan
                                </div>
                            )}
                        </div>
                        <div className="col-6">
                            <InputFormNoMaxNum
                                placeholder="Masukkan Nama PIC PT.SMI"
                                type="text"
                                label="Nama PIC PT.SMI"
                                name="nama_pic"
                                value={formAssessment.nama_pic}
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
                    <div className="row mt-3">
                        <div className="col-6">
                            <FileInputForms
                                label="Upload File Assessment"
                                placeholder={"Masukkan File Assessment"}
                                onChange={(files) =>
                                    handleAssessmentChange("dokument")(files)
                                }
                                acceptTypes={"both"}
                                required={true}
                                multiple={true}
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
                                    "File Assessment" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group">
                                <CancelButton />
                                <DraftButton
                                    data={{
                                        form: formAssessment,
                                        status: "draft",
                                    }}
                                    url={EndPointRouteTJSL.AssessmentStore}
                                    addClass="ml-2 text-[#00558D]"
                                    requiredFields={["no_proposal"]}
                                    setFieldError={setFieldError}
                                    disabled={!formAssessment.no_proposal}
                                />
                                <SubmitButton
                                    data={{
                                        form: formAssessment,
                                        status: "selesai",
                                    }}
                                    addClass="ml-2"
                                    redirectUrl={RouteTJSL.Assessment}
                                    requiredFields={[
                                        "no_proposal",
                                        "tahun",
                                        "tanggal_assessment",
                                        "nama",
                                        "alamat_lembaga_penerima_bantuan",
                                        "jumlah_bantuan_disetujui",
                                        "nama_pic",
                                        "tema",
                                        "termin_pencairan",
                                        "memo_penyaluran_ke",
                                        "jumlah_bantuan",
                                        "program_kegiatan",
                                        "dokument",
                                        "sdgs_tjsl",
                                    ]}
                                    url={EndPointRouteTJSL.AssessmentStore}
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
