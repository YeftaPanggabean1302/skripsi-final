import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import Select from "react-dropdown-select";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import SDGsSelect from "@/Components/TJSL/Components/Forms/SDGsSelect";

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
    dokument: File[] | null;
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
    dokument: File[] | null;
    sdgs_tjsl: Array<{ id: number; nama: string; image_url: string }>;
    sektor_tjsl?: any[];
}

const Edit = ({
    details,
    proposals = [],
    sdgs_tjsl = [],
    sektor_tjsl = [],
}: EditForm) => {
    const dokumentParsed = Array.isArray(details.dokument)
        ? details.dokument
        : [];
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        tahun: null,
        no_proposal: null,
        nama_lembaga: null,
        pic_pt_smi: null,
        tema: null,
        tanggal_fsa: null,
        jumlah_bantuan_diajukan: null,
        tahapan: null,
        program_kegiatan: null,
        dokument: null,
        memo_penyaluran_ke: null,
        termin_pencairan: null,
        jumlah_bantuan_disetujui: null,
        alamat: null,
        tanggal_assessment: null,
        status: null,
        images: null,
        sdgs: null,
    });

    const getSektorIdByTema = (tema: string) => {
        const sektor = sektor_tjsl.find((s) => s.tema === tema);
        return sektor ? sektor.id : "";
    };
    const [formState, setFormState] = useState<FormState>({
        id: details.id || "",
        proposal_id: details.proposal_id || "",
        tahun: details.tahun || "",
        no_proposal: details.no_proposal || "",
        nama_lembaga: details.nama_lembaga || "",
        pic_pt_smi: details.pic_pt_smi || "",
        tema: details.tema ? getSektorIdByTema(details.tema) : "",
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
        images: Array.isArray(details.sdgs_ids) ? details.sdgs_ids : [],
        sdgs: Array.isArray(details.sdgs_ids) ? details.sdgs_ids : [],
    });

    const [selectedSektor, setSelectedSektor] = useState<any>(null);

    useEffect(() => {
        if (
            (selectedSektor === null ||
                String(selectedSektor?.id) !== String(formState.tema)) &&
            sektor_tjsl.length > 0 &&
            formState.tema
        ) {
            // Cari berdasarkan id sektor
            const sektor = sektor_tjsl.find(
                (s) => String(s.id) === String(formState.tema),
            );
            setSelectedSektor(sektor || null);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sektor_tjsl, formState.tema]);
    const [proposalList, setProposalList] = useState<any>([]);
    const [loading, setLoading] = useState<boolean>(false);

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
                    tahun: data.tahun || prev.tahun,
                    no_proposal: data.no_proposal || prev.no_proposal,
                    nama_lembaga: data.nama || prev.nama_lembaga,
                    pic_pt_smi: data.nama_pic || prev.pic_pt_smi,
                    tema: getSektorIdByTema(data.tema) || prev.tema, // <-- pakai id
                    program_kegiatan:
                        data.program_kegiatan || prev.program_kegiatan,
                    jumlah_bantuan_diajukan:
                        data.jumlah_bantuan || prev.jumlah_bantuan_diajukan,
                    alamat: data.alamat_lembaga_penerima_bantuan || prev.alamat,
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

    const handleFileChange = (selectedFiles: any[] | null) => {
        setFormState((prevState) => {
            // Ambil file lama yang masih berupa objek {name, url}
            const oldFiles = (prevState.dokument || []).filter(
                (f: any) => !(f instanceof File),
            );
            // Gabungkan file lama dan file baru (File instance)
            const newFiles = selectedFiles || [];
            return {
                ...prevState,
                dokument: [...oldFiles, ...newFiles],
            };
        });
    };

    const terminOptions = Array.from({ length: 10 }, (_, i) => ({
        label: ` ${i + 1}`,
        value: String(i + 1),
    }));
    const memoOptions = Array.from({ length: 5 }, (_, i) => ({
        label: `${i + 1}`,
        value: String(i + 1),
    }));
    console.log("details.dokument:", formState.dokument);
    console.log("dokumentParsed:", dokumentParsed);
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
                            name="nama_lembaga"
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
                            name="alamat"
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
                            name="jumlah_bantuan_diajukan"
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
                                /** Ketika saya masuk ke edit kenapa field di sektor tjsl malah kosong, saya mau supaya fieldnya terisi dengan data yang lama */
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
                        <SDGsSelect
                            options={sdgs_tjsl}
                            values={sdgs_tjsl.filter((s) =>
                                (formState.sdgs || []).includes(s.id),
                            )}
                            onChange={(selected) => {
                                const ids = selected.map((s) => s.id);
                                setFormState((prev) => ({
                                    ...prev,
                                    images: ids,
                                    sdgs: ids,
                                }));
                            }}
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
                            name="pic_pt_smi"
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
                            value={formState.dokument}
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            multiple={true}
                            maxSize={10}
                            required={true}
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
                                    "tanggal_assessment",
                                    "nama_lembaga",
                                    "alamat",
                                    "jumlah_bantuan_disetujui",
                                    "pic_pt_smi",
                                    "tema",
                                    "termin_pencairan",
                                    "memo_penyaluran_ke",
                                    "jumlah_bantuan_diajukan",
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
