import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";
import { usePage } from "@inertiajs/inertia-react";
import Select from "react-dropdown-select";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import SelectRadio from "@/Components/TJSL/Components/Forms/SelectRadio";
import Axios from "axios";

interface IProposalOption {
    proposal_id: number;
    no_proposal: string;
    [key: string]: string | number | undefined;
}

interface ISuratPernyataanDetails {
    id: number;
    proposal_id: number;
    no_proposal: string;
    tahun_penerimaan_bantuan?: string;
    tanggal_surat_pernyataan?: string;
    nama_lembaga_penerima_bantuan?: string;
    alamat_lembaga_penerima_bantuan?: string;
    nama_file_assessment?: string;
    nominal_yang_disetujui?: string;
    tanggal_assessment?: string;
    sektor_tjsl?: string;
    program_kegiatan?: string;
    pic_pt_smi?: string;
    diperlukan_pks?: number;
    dokument?: string[];
    wording?: string;
    status?: string;
    [key: string]: string | number | string[] | undefined;
}

interface IPageProps {
    details: ISuratPernyataanDetails;
    tahunPenerimaanBantuan: string[];
    proposals: IProposalOption[];
}

interface IFormState {
    proposal_id: number;
    no_proposal: string;
    tahun_penerimaan_bantuan?: string;
    tanggal_surat_pernyataan?: string;
    images?: File[] | null;
    diperlukan_pks?: string;
}

const Edit = () => {
    const { props } = usePage();
    // Fix: force type-cast with unknown for Inertia.js props
    const { details, tahunPenerimaanBantuan, proposals } = (usePage().props as unknown as IPageProps);

    // Pre-fill form state from details
    const [formState, setFormState] = useState<IFormState>({
        proposal_id: details.proposal_id || 0,
        no_proposal: details.no_proposal || "",
        tahun_penerimaan_bantuan: details.tahun_penerimaan_bantuan || "",
        tanggal_surat_pernyataan: details.tanggal_surat_pernyataan || "",
        images: null, // new upload only
        diperlukan_pks: details.diperlukan_pks === 1 ? "ya" : "tidak",
    });

    // For showing existing files (not used as prop)
    const existingFiles = details.dokument || [];

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({});

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const [detailsState, setDetailsState] = useState(details);

    const handleChange = (key: keyof IFormState) => (value: string | File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    // Fix: restrict handleChange for date input
    const handleDateChange = (key: keyof IFormState) => (value: string) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            images: selectedFiles,
        }));
    };

    const [loading, setLoading] = useState(false);

    // handleChangeSelectedProposal
    const handleChangeSelectedProposal = (selectedId: number | null) => {
        setFormState((prevState) => ({
            ...prevState,
            proposal_id: selectedId || 0, // Set to 0 if null
        }));
    };

    // Proposal select: only allow current proposal, disable change
    // const proposalOptions = proposals.filter((p) => p.proposal_id === details.proposal_id);
    const proposalOptions: (IProposalOption & { id: number })[] = proposals.map((p) => ({
        ...p,
        id: p.proposal_id,
    }));

    const formatValue = (value: string | number) => {
        const numberValue = parseFloat(
            String(value).replace(/\./g, "").replace(/,/g, "."),
        );
        return isNaN(numberValue)
            ? ""
            : numberValue.toLocaleString("id-ID", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2,
            });
    };

    // Fetch proposal details when proposal_id changes
    React.useEffect(() => {
        if (!formState.proposal_id) return;

        const fetchProposalDetails = async () => {
            setLoading(true);
            try {
                const response = await Axios.post(
                    `${EndPointRouteTJSL.SuratPernyataanGetDataProposal}`,
                    { proposal_id: formState.proposal_id },
                );
                const data = response.data;

                // jika data.surat_pernyataan_memerlukan_pks == ya, set diperlukan_pks to "ya"
                let wording = "";
                if (data.surat_pernyataan_memerlukan_pks === "ya") {
                    setFormState((prev) => ({
                        ...prev,
                        diperlukan_pks: "ya",
                    }));
                    wording = "Perjanjian Kerja Sama harus dibuat jika nominal yang disetujui diatas Rp. " + formatValue(props.suratPernyataanMemerlukanPKS as string | number);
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
                    images: data.dokument || null, // Reset images for new upload
                    tanggal_surat_pernyataan: data.tanggal_surat_pernyataan || "",
                }));

                // set details ISuratPernyataanDetails
                setDetailsState((prev) => ({
                    ...prev,
                    nama_lembaga_penerima_bantuan: data.nama_lembaga_penerima_bantuan || "",
                    alamat_lembaga_penerima_bantuan: data.alamat_lembaga_penerima_bantuan || "",
                    nama_file_assessment: data.nama_file_assessment || "",
                    nominal_yang_disetujui: data.nominal_yang_disetujui || "",
                    tanggal_assessment: data.tanggal_assessment || "",
                    tanggal_surat_pernyataan: data.tanggal_surat_pernyataan || "",
                    sektor_tjsl: data.sektor_tjsl || "",
                    program_kegiatan: data.program_kegiatan || "",
                    pic_pt_smi: data.pic_pt_smi || "",
                    dokument: data.dokument || [],
                    wording: wording || "",
                }));

            } catch (error) {
                // Handle error (optional)
                setFieldError("no_proposal", "Gagal mengambil data proposal");
            } finally {
                setLoading(false);
            }
        };

        fetchProposalDetails();
    }, [formState.proposal_id]);

    const tahunOptions = tahunPenerimaanBantuan.map((t: any) => ({
        value: t.id,
        label: t.tahun_penerimaan_bantuan,
    }));

    return (
        <MainTJSL
            header="Surat Pernyataan"
            title="Daftar Surat Pernyataan"
            secondTitle={["Lihat Detil Surat Pernyataan", "Edit Surat Pernyataan"]}
            titleLinks={[
                RouteTJSL.SuratPernyataan,
                `${RouteTJSL.DetailSuratPernyataan}/${details.id}`,
            ]}
        >
            <CardForm formTitle="Edit Surat Pernyataan">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <SelectForm
                            label="Tahun Penerimaan Bantuan"
                            items={tahunOptions}
                            placeholderOptions="Pilih tahun penerimaan bantuan"
                            required={true}
                            value={formState.tahun_penerimaan_bantuan}
                            // errorMessage={errors.tahun_penerimaan_bantuan}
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
                                    formState.proposal_id
                                        ? [
                                            proposalOptions.find(
                                                (p) => String(p.id) === String(formState.proposal_id)
                                            )
                                        ].filter(Boolean) as (IProposalOption & { id: number })[]
                                        : []
                                }
                                onChange={(selected) => {
                                    const selectedId = selected[0]?.id || null;
                                    handleChangeSelectedProposal(selectedId);
                                }}
                                options={proposalOptions ? proposalOptions : []}
                                loading={loading}
                                clearOnBlur={true}
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: details.status === "Selesai" ? "#e9ecef" : "#FFFFFF",
                                    borderRadius: "8px",
                                    fontSize: "0.9rem",
                                    pointerEvents: details.status === "Selesai" ? "none" : "auto",
                                    opacity: details.status === "Selesai" ? 1 : undefined,
                                }}
                                labelField="no_proposal"
                                valueField="id"
                                searchable={true}
                                searchBy="no_proposal"
                                className={`${errors.no_proposal
                                    ? "form-control is-invalid"
                                    : ""
                                    }`}
                                disabled={details.status === "Selesai" ? true : false}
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
                            value={detailsState.nama_lembaga_penerima_bantuan || ""}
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
                            value={detailsState.alamat_lembaga_penerima_bantuan || ""}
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
                            value={detailsState.nama_file_assessment || ""}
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
                            value={detailsState.nominal_yang_disetujui || ""}
                            readOnly={true}
                            errorMessage={null}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            withBadge={true}
                            wording={detailsState.wording ?? ""}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Assessment"
                            name="tanggal_assessment"
                            value={detailsState.tanggal_assessment || ""}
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
                            onChange={handleDateChange("tanggal_surat_pernyataan")}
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
                            value={detailsState.sektor_tjsl || ""}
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
                            value={detailsState.program_kegiatan || ""}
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
                            value={detailsState.pic_pt_smi || ""}
                            errorMessage={errors.pic_pt_smi}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload Dokumen Surat Pernyataan"
                            placeholder={"Masukan file surat pernyataan"}
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            required={true}
                            errorMessage={errors.images}
                            value={detailsState.dokument || []}
                            addClassLabel="text-primary-tjsl fs-8"
                            addClassFile="fs-9"
                            multiple={false}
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
                    <div className="col-6"></div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <SubmitButton
                                data={{ form: formState, status: "Selesai", details: details.id }}
                                url={`${EndPointRouteTJSL.SuratPernyataanUpdate}`}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "proposal_id",
                                    "no_proposal",
                                    "tahun_penerimaan_bantuan",
                                    "tanggal_surat_pernyataan",
                                    "diperlukan_pks",
                                    "images",
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
