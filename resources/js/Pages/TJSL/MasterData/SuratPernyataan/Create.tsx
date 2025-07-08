import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/inertia-react";
import Select from "react-dropdown-select";
import Axios from "axios";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { YearList } from "@/Enums/YearList";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import SelectRadio from "@/Components/TJSL/Components/Forms/SelectRadio";

interface FormState {
    proposal_id: number;
    no_proposal: string;
    tahun_penerimaan_bantuan?: string;
    tanggal_surat_pernyataan?: string;
    images?: File[] | null; // Assuming this is the file input for the document
    diperlukan_pks?: string;
}

interface SuratPernyataan {
    proposal_id?: number;
    tahun_penerimaan_bantuan?: string;
    no_proposal?: string;
    nama_lembaga_penerima_bantuan?: string;
    alamat_lembaga_penerima_bantuan?: string;
    nama_file_assessment?: string;
    nominal_yang_disetujui?: string;
    tanggal_assessment?: string;
    tanggal_surat_pernyataan?: string;
    sektor_tjsl?: string;
    program_kegiatan?: string;
    pic_pt_smi?: string;
    images: File[] | null; // Assuming this is the file input for the document
}

const Create = () => {
    const { props } = usePage();

    const [formState, setFormState] = useState<FormState>({
        proposal_id: 0,
        no_proposal: "",
        tahun_penerimaan_bantuan: "",
        tanggal_surat_pernyataan: "",
        images: null, // Initialize with null or an empty array
    });

    const [proposalList, setProposalList] = useState<any>([]);
    const [loading, setLoading] = useState(false);
    const [selectedProposalId, setSelectedProposalId] = useState<
        string | number
    >(null);

    const [formSuratPernyataan, setSuratPernyataan] = useState<SuratPernyataan>({
        proposal_id: 0,
        tahun_penerimaan_bantuan: "",
        no_proposal: "",
        nama_lembaga_penerima_bantuan: "",
        alamat_lembaga_penerima_bantuan: "",
        nama_file_assessment: "",
        nominal_yang_disetujui: "",
        tanggal_assessment: "",
        tanggal_surat_pernyataan: "",
        sektor_tjsl: "",
        program_kegiatan: "",
        pic_pt_smi: "",
        images: null, // Initialize with null or an empty array
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        proposal_id: null,
        tahun_penerimaan_bantuan: null,
        no_proposal: null,
        nama_lembaga_penerima_bantuan: null,
        alamat_lembaga_penerima_bantuan: null,
        nama_file_assessment: null,
        nominal_yang_disetujui: null,
        tanggal_assessment: null,
        tanggal_surat_pernyataan: null,
        sektor_tjsl: null,
        program_kegiatan: null,
        pic_pt_smi: null,
        images: null, // Initialize with null or an empty array
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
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
            images: selectedFiles, // Update the upload_files in the state
        }));
        // if (selectedFiles && selectedFiles.length > 0) {
        //     const file = selectedFiles[0];
        //     const url = URL.createObjectURL(file);
        //     setPreviewUrl(url);
        // } else {
        //     setPreviewUrl(undefined);
        // }
    };

    useEffect(() => {
        setProposalList(props.proposals);
    }, []);

    useEffect(() => {
        handleProposalChange(selectedProposalId);
    }, [selectedProposalId]);

    // const handleChangeTahunPenerimaanBantuan = (key: keyof FormState) => async (value: any) => {
    //     setFormState((prevState) => ({
    //         ...prevState,
    //         tahun_penerimaan_bantuan: value,
    //         proposal_id: 0, // Reset proposal_id when year changes
    //         no_proposal: "", // Reset no_proposal as well
    //     }));
    //     setSelectedProposalId(null); // Ensure selectedProposalId is reset immediately

    //     if (value) {
    //         setLoading(true);
    //         try {
    //             const response = await Axios.post(
    //                 `${EndPointRouteTJSL.SuratPernyataanGetDataProposal}`,
    //                 { tahun: value }
    //             );
    //             const data = response.data;
    //             setProposalList(data.proposals || []);
    //             setSuratPernyataan((prev) => ({
    //                 ...prev,
    //                 proposal_id: 0,
    //                 no_proposal: "",
    //                 nama_lembaga_penerima_bantuan: "",
    //                 alamat_lembaga_penerima_bantuan: "",
    //                 nama_file_assessment: "",
    //                 nominal_yang_disetujui: "",
    //                 tanggal_assessment: "",
    //                 sektor_tjsl: "",
    //                 program_kegiatan: "",
    //                 pic_pt_smi: "",
    //                 images: null,
    //             }));
    //             // reset memerlukan_pks
    //             setFormState((prev) => ({
    //                 ...prev,
    //                 diperlukan_pks: "",
    //             }));

    //         } catch (error) {
    //             console.error("Error fetching proposal list:", error);
    //         } finally {
    //             setLoading(false);
    //         }
    //     } else {
    //         setProposalList([]);
    //         setSuratPernyataan((prev) => ({
    //             ...prev,
    //             proposal_id: 0,
    //             no_proposal: "",
    //             nama_lembaga_penerima_bantuan: "",
    //             alamat_lembaga_penerima_bantuan: "",
    //             nama_file_assessment: "",
    //             nominal_yang_disetujui: "",
    //             tanggal_assessment: "",
    //             sektor_tjsl: "",
    //             program_kegiatan: "",
    //             pic_pt_smi: "",
    //             images: null,
    //         }));
    //     }
    // };

    const handleProposalChange = async (proposal_id) => {
        if (!proposal_id) return;

        setLoading(true);

        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.SuratPernyataanGetDataProposal}`,
                { proposal_id: proposal_id },
            );
            const data = response.data;

            // jika data.surat_pernyataan_memerlukan_pks == ya, set diperlukan_pks to "ya"
            if (data.surat_pernyataan_memerlukan_pks === "ya") {
                setFormState((prev) => ({
                    ...prev,
                    diperlukan_pks: "ya",
                }));
            } else {
                setFormState((prev) => ({
                    ...prev,
                    diperlukan_pks: "tidak",
                }));
            }

            // set no_proposal and proposal_id in formState
            setFormState((prev) => ({
                ...prev,
                proposal_id: data.proposal_id || 0,
                no_proposal: data.no_proposal || "",
                tahun_penerimaan_bantuan: data.tahun || "",
            }));

            setSuratPernyataan((prev) => ({
                ...prev,
                proposal_id: formState.proposal_id || 0,
                tahun_penerimaan_bantuan: data.tahun || "",
                nama_lembaga_penerima_bantuan: data.nama_lembaga_penerima_bantuan || "",
                alamat_lembaga_penerima_bantuan: data.alamat_lembaga_penerima_bantuan || "",
                nama_file_assessment: data.nama_file_assessment || "",
                nominal_yang_disetujui: data.nominal_yang_disetujui || "",
                tanggal_assessment: data.tanggal_assessment || "",
                sektor_tjsl: data.sektor_tjsl || "",
                program_kegiatan: data.program_kegiatan || "",
                pic_pt_smi: data.pic_pt_smi || "",
            }));
        } catch (error) {
            // handle error
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainTJSL
            header="Surat Pernyataan"
            title="Daftar Surat Pernyataan"
            secondTitle="Tambah Baru Surat Pernyataan"
            titleLinks={[RouteTJSL.SuratPernyataan]}
        >
            <CardForm formTitle="Tambah Baru Surat Pernyataan">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <SelectForm
                            label="Tahun Penerimaan Bantuan"
                            items={YearList}
                            // onChange={handleChangeTahunPenerimaanBantuan("tahun_penerimaan_bantuan")}
                            placeholderOptions="Pilih tahun penerimaan bantuan"
                            required={true}
                            value={formState.tahun_penerimaan_bantuan}
                            errorMessage={errors.tahun_penerimaan_bantuan}
                            addClassLabel="text-primary-tjsl fs-8"
                            addClassSelect="fs-9"
                            disabled={true}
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
                                    selectedProposalId
                                        ? [
                                            proposalList.find(
                                                (p) => String(p.id) === String(selectedProposalId)
                                            ) || {},
                                        ]
                                        : []
                                }
                                onChange={(selected) => {
                                    const selectedId = selected[0]?.id || null;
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
                                labelField="no_proposal"
                                valueField="id"
                                searchable={true}
                                searchBy="no_proposal"
                                className={`${errors.no_proposal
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
                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penerima Bantuan"
                            name="nama_lembaga_penerima_bantuan"
                            value={formSuratPernyataan.nama_lembaga_penerima_bantuan}
                            errorMessage={errors.nama_lembaga_penerima_bantuan}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Alamat Lembaga Penerima Bantuan"
                            name="alamat_lembaga_penerima_bantuan"
                            value={formSuratPernyataan.alamat_lembaga_penerima_bantuan}
                            errorMessage={errors.alamat_lembaga_penerima_bantuan}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama File Assessment"
                            name="nama_file_assessment"
                            value={formSuratPernyataan.nama_file_assessment}
                            errorMessage={errors.nama_file_assessment}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputDecimalNumber
                            type="text"
                            label="Nominal Yang Disetujui"
                            name="nominal_yang_disetujui"
                            value={formSuratPernyataan.nominal_yang_disetujui}
                            readOnly={true}
                            errorMessage={null}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            withBadge={true}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Assessment"
                            name="tanggal_assessment"
                            value={formSuratPernyataan.tanggal_assessment}
                            errorMessage={errors.tanggal_assessment}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Surat Pernyataan"
                            name="tanggal_surat_pernyataan"
                            placeholder="Pilih tanggal surat pernyataan"
                            value={formState.tanggal_surat_pernyataan}
                            onChange={handleChange(
                                "tanggal_surat_pernyataan",
                            )}
                            errorMessage={errors.tanggal_surat_pernyataan}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            required={true}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Sektor TJSL"
                            name="sektor_tjsl"
                            value={formSuratPernyataan.sektor_tjsl}
                            errorMessage={errors.sektor_tjsl}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Program Kegiatan"
                            name="program_kegiatan"
                            value={formSuratPernyataan.program_kegiatan}
                            errorMessage={errors.program_kegiatan}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="PIC PT.SMI"
                            name="pic_pt_smi"
                            value={formSuratPernyataan.pic_pt_smi}
                            errorMessage={errors.pic_pt_smi}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload Dokumen Surat Pernyataan"
                            placeholder="Masukan file surat pernyataan"
                            onChange={handleFileChange}
                            required={true}
                            acceptTypes="pdf"
                            errorMessage={errors.images}
                            multiple={false}
                            addClassLabel="text-primary-tjsl fs-8 mt-2"
                            maxSize={10}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <SelectRadio
                            name="diperlukan_pks"
                            label="Diperlukan PKS?"
                            options={[
                                { label: "Ya", value: "ya" },
                                { label: "Tidak", value: "tidak" },
                            ]}
                            value={formState.diperlukan_pks || ""}
                            onChange={handleChange("diperlukan_pks")}
                            errorMessage={errors.diperlukan_pks}
                            addClassLabel="text-primary-tjsl fs-8"
                            addClassRadioLabel="fs-9 fs-9"
                            required={true}
                        />
                    </div>
                    <div className="col-6">
                    </div>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <SubmitButton
                                data={{ form: formState, status: "Selesai" }}
                                url={EndPointRouteTJSL.SuratPernyataanStore}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "proposal_id",
                                    "no_proposal",
                                    "tahun_penerimaan_bantuan",
                                    "tanggal_surat_pernyataan",
                                    "images",
                                    "diperlukan_pks",
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL >
    );
};

export default Create;
