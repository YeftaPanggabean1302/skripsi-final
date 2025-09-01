import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import Select from "react-dropdown-select";
import SelectRadio from "@/Components/TJSL/Components/Forms/SelectRadio";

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
    diperlukan_survei?: boolean; // add survei field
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
        diperlukan_survei: boolean;
        survei: number;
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
        diperlukan_survei: details.survei == 0 ? false : true, // initialize survei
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
        // khusus untuk survei radio
        if (key === "diperlukan_survei") {
            setFormState((prevState) => ({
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

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            dokument: selectedFiles,
        }));
    };

    return (
        <MainTJSL
            header="Form Screening Awal"
            title="Daftar Form Screening Awal"
            secondTitle={[
                "Lihat Detil Form Screening Awal",
                "Detil Form Screening Awal",
            ]}
            titleLinks={[RouteTJSL.FSA, `${RouteTJSL.DetailFSA}/${details.id}`]}
        >
            <CardForm formTitle="Edit Form Screening Awal">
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
                            </label>
                            <div
                                className="px-2 text-primary-tjsl"
                                style={{
                                    color: "#495057",
                                    minWidth: "17vw",
                                    backgroundColor: "#E9ECEF",
                                    borderRadius: "8px",
                                    fontSize: "0.75rem",
                                    padding: "8px 12px",
                                    border: "1px solid #ced4da", // Sesuaikan dengan border Select
                                }}
                            >
                                {formState.proposal_id
                                    ? proposalList.find(
                                          (p) => p.id === formState.proposal_id,
                                      )?.no_proposal
                                    : "Pilih nomor proposal"}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penerima Bantuan"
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
                            errorMessage={errors.tanggal_fsa}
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
                            loading={loading}
                            clearOnBlur={true}
                            style={{ borderRadius: "8px" }}
                            className={`px-2 fs-9 ${
                                errors.tahapan ? "form-control is-invalid" : ""
                            }`}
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
                            acceptTypes={"pdf"}
                            errorMessage={errors.dokument}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            multiple={false}
                            maxSize={100}
                        />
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
                            value={formState.diperlukan_survei ? "ya" : "tidak"}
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
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "selesai",
                                    id: details.id,
                                }}
                                addClass="ml-2"
                                redirectUrl={RouteTJSL.FSA}
                                requiredFields={[
                                    "tanggal_fsa",
                                    "tahapan",
                                    "dokument",
                                    "diperlukan_survei", // add survei as required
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
