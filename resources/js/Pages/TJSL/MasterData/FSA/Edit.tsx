import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { YearList } from "@/Enums/YearList";
import MainTJSL from "@/Layouts/MainTJSL";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import TableDetailAnggaranMemoPayung from "@/Components/TJSL/Components/Table/TableDetailAnggaranMemoPayung";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import Select from "react-dropdown-select";

interface FormState {
    id: number | string;
    proposal_id?: number | string;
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
    status: string;
}

interface EditForm {
    details: {
        id: number;
        proposal_id: number;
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
        status: string;
    };
}

const Edit = ({
    details,
    proposals = [],
}: EditForm & { proposals?: any[] }) => {
    useEffect(() => {
        if (proposals && proposals.length > 0) {
            setProposalList(
                proposals.map((p) => ({
                    id: p.proposal_id ?? p.id,
                    no_proposal: p.no_proposal,
                })),
            );
        }
    }, [proposals]);
    const dokumentFsaParsed =
        details.dokument &&
        typeof details.dokument === "string" &&
        details.dokument !== "" &&
        details.dokument !== "undefined"
            ? JSON.parse(details.dokument)
            : [];
    const currentYear = new Date().getFullYear();
    const [formState, setFormState] = useState<FormState>({
        id: details.id || "",
        proposal_id: details.proposal_id || "",
        tahun: details.tahun || "",
        no_proposal: details.no_proposal || "",
        nama: details.nama || "",
        nama_pic: details.nama_pic || "",
        tema: details.tema || "",
        tanggal_fsa: details.tanggal_fsa || null,
        jumlah_bantuan_diajukan: details.jumlah_bantuan_diajukan || "",
        tahapan: details.tahapan || "",
        program_kegiatan: details.program_kegiatan || "",
        dokument: dokumentFsaParsed.length > 0 ? dokumentFsaParsed : null,
        status: details.status || "",
    });
    const [proposalList, setProposalList] = useState<any>([]);
    const [selectedProposalId, setSelectedProposalId] = useState<
        string | number
    >(null);
    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        tahun_usulan: null,
        no_proposal: null,
        nama: null,
        nama_pic: null,
        tema: null,
        tanggal_fsa: null,
        jumlah_bantuan_kegiatan: null,
        tahapan: null,
        program_kegiatan: null,
        dokument: null,
        status: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };
    const handleProposalChange = async (selected: any[]) => {
        const selectedId = selected[0]?.id || null;
        setSelectedProposalId(selectedId);
        setFormState((prev) => ({
            ...prev,
            proposal_id: selectedId,
        }));

        if (selectedId) {
            // Ambil data proposal dari backend
            try {
                const response = await Axios.post(
                    `${EndPointRouteTJSL.FSAGetDataProposal}`,
                    { proposal_id: selectedId }, // Kirim proposal_id ke backend
                );
                const data = response.data;
                setFormState((prev) => ({
                    ...prev,
                    tahun: data.tahun || "",
                    no_proposal: data.no_proposal || "",
                    nama: data.nama || "",
                    nama_pic: data.nama_pic || "",
                    tema: data.tema || "",
                    program_kegiatan: data.program_kegiatan || "",
                }));
            } catch (err) {
                // Handle error jika perlu
            }
        }
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            dokument: selectedFiles,
        }));
    };

    return (
        <MainTJSL
            header="Form Survei Awal"
            title="Daftar Form Survei Awal"
            secondTitle={[
                "Lihat Detil Form Survei Awal",
                "Detil Form Survei Awal",
            ]}
            titleLinks={[RouteTJSL.FSA, `${RouteTJSL.DetailFSA}/${details.id}`]}
        >
            <CardForm formTitle="Tambah Baru Form Survei Awal">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Tahun Usulan Proposal"
                            placeholder={"Masukan Tahun Proposal"}
                            value={formState.tahun}
                            name="tahun"
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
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
                                    formState.proposal_id
                                        ? [
                                              proposalList.find(
                                                  (p) =>
                                                      p.id ===
                                                      formState.proposal_id,
                                              ) || {},
                                          ]
                                        : []
                                }
                                onChange={handleProposalChange}
                                options={proposalList ? proposalList : []}
                                loading={loading}
                                clearOnBlur={true}
                                disabled={true}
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
                            value={formState.nama}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama PIC PT.SMI"
                            name="nama_pic"
                            value={formState.nama_pic}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Sektor TJSL"
                            name="sektor_tjsl"
                            value={formState.tema}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal FSA"
                            placeholder="Pilih tanggal FSA"
                            name="tanggal_fsa"
                            onChange={handleChange("tanggal_fsa")}
                            value={formState.tanggal_fsa}
                            required={true}
                            errorMessage={errors.tanggal_fsa}
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputDecimalNumber
                            label="Jumlah Bantuan Diajukan"
                            placeholder="Masukan Jumlah Bantuan Diajukan"
                            name="jumlah_bantuan_diajukan"
                            onChange={handleChange("jumlah_bantuan_diajukan")}
                            value={formState.jumlah_bantuan_diajukan}
                            required={true}
                            errorMessage={errors.jumlah_bantuan_diajukan}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                            withBadge={true}
                            readOnly={true}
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
                                formState.tahapan
                                    ? [
                                          {
                                              id: formState.tahapan,
                                              tahapan: formState.tahapan,
                                          },
                                      ]
                                    : []
                            }
                            onChange={(selected) => {
                                // Ambil value tahapan dari selected[0]
                                handleChange("tahapan")(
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
                            style={{ borderRadius: "8px" }}
                            className={`px-2 fs-9 ${
                                errors.tahapan ? "form-control is-invalid" : ""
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
                            value={formState.program_kegiatan}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Dokumen FSA"
                            placeholder={"Masukan dokumen FSA"}
                            value={details.dokument}
                            onChange={handleFileChange}
                            acceptTypes={"both"}
                            required={true}
                            errorMessage={errors.dokument}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            multiple={false}
                            maxSize={100}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "selesai",
                                    id: details.id,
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
                                url={EndPointRouteTJSL.FSAUpdate}
                                setFieldError={setFieldError}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
