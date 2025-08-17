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
import { Input } from "antd";
import InputValidationJumlah from "@/Components/TJSL/Components/Forms/InputValidationJumlah";

interface FormState {
    id: number | string;
    proposal_id?: number | string;
    tahun: string;
    no_proposal: string;
    nama_lembaga: string;
    pic_pt_smi: string;
    users_pic_id: number | string;
    tema: string;
    tanggal_fsa: string;
    jumlah_bantuan_diajukan: string;
    tahapan: string;
    program_kegiatan: string;
    dokument: File[];
    nama_file_assessment: string;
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
    dokument: File[];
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
        nama_file_assessment: null,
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
        users_pic_id: details.users_pic_id || "",
        tema: details.tema ? getSektorIdByTema(details.tema) : "",
        tanggal_fsa: details.tanggal_fsa || "",
        jumlah_bantuan_diajukan: details.jumlah_bantuan_diajukan || "",
        tahapan: details.tahapan || "",
        program_kegiatan: details.program_kegiatan || "",
        dokument: dokumentParsed.length > 0 ? dokumentParsed : [],
        memo_penyaluran_ke: details.memo_penyaluran_ke || "",
        termin_pencairan: details.termin_pencairan || "",
        nama_file_assessment: details.nama_file_assessment || "",
        jumlah_bantuan_disetujui: details.jumlah_bantuan_disetujui || "",
        alamat: details.alamat || "",
        tanggal_assessment: details.tanggal_assessment || "",
        status: details.status || "",
        images: Array.isArray(details.sdgs_ids) ? details.sdgs_ids : [],
        sdgs: Array.isArray(details.sdgs_ids) ? details.sdgs_ids : [],
    });

    const [selectedSektor, setSelectedSektor] = useState<any>(null);

    // NEW: Anggaran checking states
    const [checkingAnggaran, setCheckingAnggaran] = useState(false);
    const [anggaranError, setAnggaranError] = useState<string | null>(null);
    const [hasSisaAnggaran, setHasSisaAnggaran] = useState(true);
    const lastCheckedRef = React.useRef<{ sektor: any; amount: number | null }>(
        {
            sektor: null,
            amount: null,
        },
    );
    // NEW: track user edits for debounce
    const [jumlahDisetujuiDirty, setJumlahDisetujuiDirty] = useState(false);

    // helper
    const parseNumber = (val: any): number =>
        Number(
            String(val ?? 0)
                .replace(/\./g, "")
                .replace(/,/g, ""),
        );

    useEffect(() => {
        if (
            (selectedSektor === null ||
                String(selectedSektor?.id) !== String(formState.tema)) &&
            sektor_tjsl.length > 0 &&
            formState.tema
        ) {
            const sektor = sektor_tjsl.find(
                (s) => String(s.id) === String(formState.tema),
            );
            setSelectedSektor(sektor || null);
        }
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

    useEffect(() => {
        const disetujui = parseNumber(formState.jumlah_bantuan_disetujui || 0);
        const diajukan = parseNumber(formState.jumlah_bantuan_diajukan || 0);
        if (disetujui > diajukan) {
            setErrors((prev) => ({
                ...prev,
                jumlah_bantuan_disetujui:
                    "Jumlah bantuan yang disetujui tidak boleh melebihi dari bantuan yang diajukan",
            }));
        } else {
            setErrors((prev) => {
                const { jumlah_bantuan_disetujui, ...rest } = prev;
                return rest;
            });
        }
    }, [formState.jumlah_bantuan_disetujui, formState.jumlah_bantuan_diajukan]);

    // NEW: check sisa anggaran
    const checkSisaAnggaran = async () => {
        const sektorId = formState.tema;
        const amount = parseNumber(formState.jumlah_bantuan_disetujui);
        if (!sektorId || !amount) return;
        if (
            lastCheckedRef.current.sektor === sektorId &&
            lastCheckedRef.current.amount === amount
        ) {
            return;
        }
        lastCheckedRef.current = { sektor: sektorId, amount };
        setCheckingAnggaran(true);
        setAnggaranError(null);
        try {
            const resp = await Axios.post(
                EndPointRouteTJSL.AssessmentCheckAnggaranEdit,
                {
                    sektor_tjsl_id: sektorId,
                    jumlah_bantuan_disetujui: amount,
                    proposal_id: formState.proposal_id,
                    assessment_id: formState.id,
                },
            );
            const { has_sisa_anggaran, message } = resp.data || {};
            if (has_sisa_anggaran) {
                setAnggaranError(
                    message || "Sisa anggaran untuk sektor ini tidak tersedia.",
                );
            } else {
                setAnggaranError(null);
            }
            // Keep hasSisaAnggaran semantics same as Create (only false on request failure)
            setHasSisaAnggaran(true);
        } catch (e) {
            setHasSisaAnggaran(false);
            setAnggaranError("Gagal memeriksa sisa anggaran.");
        } finally {
            setCheckingAnggaran(false);
        }
    };

    // NEW (replaces previous immediate effect): debounced auto-check
    useEffect(() => {
        if (!jumlahDisetujuiDirty) return;
        if (formState.tema && formState.jumlah_bantuan_disetujui) {
            const timer = setTimeout(() => {
                checkSisaAnggaran();
            }, 600); // debounce delay
            return () => clearTimeout(timer);
        }
    }, [
        formState.jumlah_bantuan_disetujui,
        formState.tema,
        jumlahDisetujuiDirty,
    ]);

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
                    tema: getSektorIdByTema(data.tema) || prev.tema,
                    program_kegiatan:
                        data.program_kegiatan || prev.program_kegiatan,
                    jumlah_bantuan_diajukan:
                        data.jumlah_bantuan || prev.jumlah_bantuan_diajukan,
                    alamat: data.alamat_lembaga_penerima_bantuan || prev.alamat,
                }));
            } catch (err) {}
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

    const terminOptions = Array.from({ length: 4 }, (_, i) => ({
        label: ` ${i + 1}`,
        value: String(i + 1),
    }));
    const memoOptions = Array.from({ length: 10 }, (_, i) => ({
        label: `${i + 1}`,
        value: String(i + 1),
    }));

    const handleBlurJumlahDisetujui = () => {
        if (formState.tema && formState.jumlah_bantuan_disetujui) {
            checkSisaAnggaran();
        }
    };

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
                            type="text"
                            label="Nama File Assessment"
                            value={formState.nama_file_assessment}
                            onChange={handleChange("nama_file_assessment")}
                            name="nama_file"
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            errorMessage={errors.nama_file_assessment}
                        />
                    </div>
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
                                // NEW reset anggaran state when sector changes
                                setHasSisaAnggaran(true);
                                setAnggaranError(null);
                                lastCheckedRef.current = {
                                    sektor: null,
                                    amount: null,
                                };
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
                </div>
                <div className="row justify-content-center mt-3">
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
                            withBadge={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputValidationJumlah
                            type="text"
                            label="Jumlah Bantuan Disetujui"
                            name="jumlah_bantuan_disetujui"
                            onChange={(v) => {
                                setJumlahDisetujuiDirty(true);
                                handleChange("jumlah_bantuan_disetujui")(v);
                            }}
                            value={formState.jumlah_bantuan_disetujui}
                            errorMessage={
                                errors.jumlah_bantuan_disetujui || anggaranError
                            }
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            required={true}
                            withBadge={true}
                            onBlur={handleBlurJumlahDisetujui}
                        />
                        {checkingAnggaran && (
                            <div className="fs-10 text-muted mt-1">
                                Memeriksa sisa anggaran...
                            </div>
                        )}
                    </div>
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
                        {errors.termin_pencairan && (
                            <div
                                className="fs-10"
                                style={{
                                    color: "#dc3545",
                                    marginTop: ".25rem",
                                    fontSize: "80%",
                                }}
                            >
                                "Termin Pencairan" dibutuhkan.
                            </div>
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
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
                            errorMessage={errors.sdgs}
                        />
                    </div>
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
                        {errors.memo_penyaluran_ke && (
                            <div
                                className="fs-10"
                                style={{
                                    color: "#dc3545",
                                    marginTop: ".25rem",
                                    fontSize: "80%",
                                }}
                            >
                                {errors.memo_penyaluran_ke}
                            </div>
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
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
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Assessment"
                            placeholder={"Masukan File Assessment"}
                            value={details.dokument}
                            onChange={handleFileChange}
                            acceptTypes={"both"}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            multiple={true}
                            maxSize={10}
                            required={true}
                            errorMessage={errors.dokument}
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
                                    "tanggal_assessment",
                                    "jumlah_bantuan_disetujui",
                                    "tema",
                                    "termin_pencairan",
                                    "memo_penyaluran_ke",
                                    "dokument",
                                    "sdgs",
                                    "nama_file_assessment",
                                ]}
                                url={EndPointRouteTJSL.AssessmentUpdate}
                                setFieldError={setFieldError}
                                disabled={!hasSisaAnggaran || checkingAnggaran}
                                beforeSubmit={() => {
                                    const disetujui = parseNumber(
                                        formState.jumlah_bantuan_disetujui || 0,
                                    );
                                    const diajukan = parseNumber(
                                        formState.jumlah_bantuan_diajukan || 0,
                                    );
                                    if (disetujui > diajukan) {
                                        setFieldError(
                                            "jumlah_bantuan_disetujui",
                                            "Jumlah bantuan yang disetujui tidak boleh melebihi dari bantuan yang diajukan",
                                        );
                                        return false;
                                    }
                                    if (anggaranError) {
                                        setFieldError(
                                            "jumlah_bantuan_disetujui",
                                            anggaranError,
                                        );
                                        return false;
                                    }
                                    if (!hasSisaAnggaran) {
                                        setFieldError(
                                            "jumlah_bantuan_disetujui",
                                            anggaranError ||
                                                "Sisa anggaran tidak mencukupi.",
                                        );
                                        return false;
                                    }
                                    return true;
                                }}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
