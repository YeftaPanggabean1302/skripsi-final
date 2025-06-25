import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import Select from "react-dropdown-select";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";

interface FormState {
    id: number | string;
    proposal_id?: number | string;
    tahun: string;
    no_proposal: string;
    nama_lembaga: string;
    pic_pt_smi: string;
    tema: string;
    tanggal_fsa: string;
    jumlah_bantuan_diajukan: string;
    tahapan: string;
    program_kegiatan: string;
    dokument: File[] | string[] | null;
    memo_penyaluran_ke: string;
    termin_pencairan: string;
    jumlah_bantuan_disetujui: string;
    alamat: string;
    tanggal_assessment: string;
    status: string;
    images: number[];
    sdgs?: number[];
}

interface EditForm {
    details: any;
    proposals?: any[];
    sdgs_tjsl: Array<{ id: number; nama: string; image_url: string }>;
    sektor_tjsl?: any[];
}

const Edit = ({
    details,
    proposals = [],
    sdgs_tjsl = [],
    sektor_tjsl = [],
}: EditForm) => {
    const dokumentParsed =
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
        nama_lembaga: details.nama_lembaga || "",
        pic_pt_smi: details.pic_pt_smi || "",
        tema: details.tema || "",
        tanggal_fsa: details.tanggal_fsa || "",
        jumlah_bantuan_diajukan: details.jumlah_bantuan_diajukan || "",
        tahapan: details.tahapan || "",
        program_kegiatan: details.program_kegiatan || "",
        dokument: dokumentParsed.length > 0 ? dokumentParsed : null,
        memo_penyaluran_ke: details.memo_penyaluran_ke || "",
        termin_pencairan: details.termin_pencairan || "",
        jumlah_bantuan_disetujui: details.jumlah_bantuan_disetujui || "",
        alamat: details.alamat || "",
        tanggal_assessment: details.tanggal_assessment || "",
        status: details.status || "",
        images: Array.isArray(details.images)
            ? details.images
            : details.images
            ? typeof details.images === "string" && details.images.includes("[")
                ? JSON.parse(details.images)
                : [Number(details.images)]
            : [],
        sdgs: details.sdgs || [],
    });

    const [selectedSektor, setSelectedSektor] = useState<any>(null);

    useEffect(() => {
        if (formState && sektor_tjsl && sektor_tjsl.length > 0) {
            const sektor = sektor_tjsl.find(
                (s) => String(s.id) === String(formState.tema),
            );
            setSelectedSektor(sektor || null);
        }
    }, [formState.tema, sektor_tjsl]);

    const [proposalList, setProposalList] = useState<any>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({});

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

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleProposalChange = async (selected: any[]) => {
        const selectedId = selected[0]?.id || null;
        setFormState((prev) => ({
            ...prev,
            proposal_id: selectedId,
        }));

        if (selectedId) {
            try {
                const response = await Axios.post(
                    `${EndPointRouteTJSL.AssessmentGetDataProposal}`,
                    { proposal_id: selectedId },
                );
                const data = response.data;
                setFormState((prev) => ({
                    ...prev,
                    tahun: data.tahun || "",
                    no_proposal: data.no_proposal || "",
                    nama_lembaga: data.nama_lembaga || "",
                    pic_pt_smi: data.pic_pt_smi || "",
                    tema: data.tema || "",
                    program_kegiatan: data.program_kegiatan || "",
                    jumlah_bantuan_diajukan: data.jumlah_bantuan_diajukan || "",
                    alamat: data.alamat || "",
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

    const terminOptions = Array.from({ length: 10 }, (_, i) => ({
        label: ` ${i + 1}`,
        value: String(i + 1),
    }));
    const memoOptions = Array.from({ length: 5 }, (_, i) => ({
        label: `${i + 1}`,
        value: String(i + 1),
    }));
    return (
        <MainTJSL
            header="Assessment"
            title="Daftar Assessment"
            secondTitle={["Lihat Detil Assessment", "Edit Assessment"]}
            titleLinks={[
                RouteTJSL.Assessment,
                `${RouteTJSL.DetailAssessment}/${details.id}`,
            ]}
        >
            <CardForm formTitle="Edit Assessment">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Tahun Usulan Proposal"
                            value={formState.tahun}
                            name="tahun"
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Proposal"
                            name="no_proposal"
                            value={formState.no_proposal}
                            readOnly={true}
                            errorMessage={null}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Assessment"
                            name="tanggal_assessment"
                            value={formState.tanggal_assessment}
                            onChange={handleChange("tanggal_assessment")}
                            errorMessage={null}
                            maxLength={10}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            required={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penerima Bantuan"
                            name="nama"
                            value={formState.nama_lembaga}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={100}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <InputForm
                            type="text"
                            label="Alamat Lembaga Penerima Bantuan"
                            name="alamat_lembaga_penerima_bantuan"
                            value={formState.alamat}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={200}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <label className="text-primary-tjsl fs-8">
                            <span>Sektor TJSL</span>
                            <span style={{ color: "red" }}> *</span>
                        </label>
                        <Select
                            multi={false}
                            placeholder="Pilih sektor TJSL"
                            values={selectedSektor ? [selectedSektor] : []}
                            onChange={(selected) => {
                                setSelectedSektor(selected[0] || null);
                                setFormState((prev) => ({
                                    ...prev,
                                    tema: selected[0]?.id || "",
                                }));
                            }}
                            options={sektor_tjsl}
                            labelField="tema"
                            valueField="id"
                            searchable={true}
                            className="px-2 text-primary-tjsl"
                            style={{
                                minWidth: "17vw",
                                backgroundColor: "#FFFFFF",
                                borderRadius: "8px",
                                fontSize: "0.9rem",
                            }}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Program Kegiatan"
                            name="program_kegiatan"
                            onChange={handleChange("program_kegiatan")}
                            value={formState.program_kegiatan}
                            errorMessage={errors.program_kegiatan}
                            maxLength={100}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputDecimalNumber
                            type="text"
                            label="Jumlah Bantuan Diajukan"
                            name="jumlah_bantuan"
                            value={formState.jumlah_bantuan_diajukan}
                            readOnly={true}
                            errorMessage={null}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <InputDecimalNumber
                            type="text"
                            label="Jumlah Bantuan Disetujui"
                            name="jumlah_bantuan_disetujui"
                            onChange={handleChange("jumlah_bantuan_disetujui")}
                            value={formState.jumlah_bantuan_disetujui}
                            errorMessage={errors.jumlah_bantuan_disetujui}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <label className="text-primary-tjsl fs-8">
                            <span>Termin Pencairan</span>
                            <span style={{ color: "red" }}> *</span>
                        </label>
                        <Select
                            multi={false}
                            placeholder="Pilih Termin"
                            options={terminOptions}
                            values={terminOptions.filter(
                                (opt) =>
                                    String(opt.value) ===
                                    String(formState.termin_pencairan),
                            )}
                            onChange={(selected) => {
                                setFormState((prev) => ({
                                    ...prev,
                                    termin_pencairan: selected[0]?.value || "",
                                }));
                            }}
                            labelField="label"
                            valueField="value"
                            className="px-2 text-primary-tjsl"
                            style={{
                                minWidth: "17vw",
                                backgroundColor: "#FFFFFF",
                                borderRadius: "8px",
                                fontSize: "0.9rem",
                            }}
                            required={true}
                        />
                    </div>
                    <div className="col-6">
                        <label className="text-primary-tjsl fs-8">
                            <span>SDGs</span>
                            <span style={{ color: "red" }}> *</span>
                        </label>
                        <Select
                            multi={true}
                            placeholder="Pilih SDGs"
                            options={sdgs_tjsl}
                            values={sdgs_tjsl.filter((s) =>
                                (formState.images || []).includes(s.id),
                            )}
                            onChange={(selected) => {
                                setFormState((prev) => ({
                                    ...prev,
                                    images: selected.map((s) => s.id),
                                }));
                            }}
                            valueField="id"
                            labelField="nama"
                            required={true}
                            loading={loading}
                            clearOnBlur={true}
                            style={{
                                minWidth: "17vw",
                                backgroundColor: "#FFFFFF",
                                borderRadius: "8px",
                                fontSize: "0.9rem",
                            }}
                            className="px-2 text-primary-tjsl"
                            itemRenderer={({ item }) => (
                                <div
                                    key={item.id}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                    }}
                                >
                                    <img
                                        src={item.image_url}
                                        alt={item.nama}
                                        style={{
                                            width: 24,
                                            height: 24,
                                            marginRight: 8,
                                        }}
                                    />
                                    {item.nama}
                                </div>
                            )}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <label className="text-primary-tjsl fs-8">
                            <span>Memo Penyaluran Ke-</span>
                            <span style={{ color: "red" }}> *</span>
                        </label>
                        <Select
                            multi={false}
                            placeholder="Pilih Memo"
                            options={memoOptions}
                            values={memoOptions.filter(
                                (opt) =>
                                    String(opt.value) ===
                                    String(formState.memo_penyaluran_ke),
                            )}
                            onChange={(selected) => {
                                setFormState((prev) => ({
                                    ...prev,
                                    memo_penyaluran_ke:
                                        selected[0]?.value || "",
                                }));
                            }}
                            labelField="label"
                            valueField="value"
                            className="px-2 text-primary-tjsl"
                            style={{
                                minWidth: "17vw",
                                backgroundColor: "#FFFFFF",
                                borderRadius: "8px",
                                fontSize: "0.9rem",
                            }}
                            required={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama PIC PT.SMI"
                            name="nama_pic"
                            value={formState.pic_pt_smi}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={100}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <FileInputForms
                            label="Upload File Assessment"
                            placeholder={"Masukan File Assessment"}
                            value={details.dokument}
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            errorMessage={errors.dokument}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            multiple={false}
                            maxSize={100}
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
                                redirectUrl={RouteTJSL.Assessment}
                                requiredFields={[
                                    "no_proposal",
                                    "tahun",
                                    "nama",
                                    "nama_pic",
                                    "tema",
                                    "tanggal_assessment",
                                    "jumlah_bantuan",
                                    "termin_pencairan",
                                    "program_kegiatan",
                                    "dokument",
                                    "sdgs",
                                ]}
                                url={EndPointRouteTJSL.AssessmentUpdate}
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
