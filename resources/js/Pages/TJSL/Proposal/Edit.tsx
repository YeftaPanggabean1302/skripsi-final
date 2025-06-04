import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/Proposal/DraftButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/Proposal/SubmitButton";
import CardCollapse from "@/Components/TJSL/Components/Cards/CardCollapse";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import SearchLdap from "@/Components/TJSL/Components/LDAP/SearchLdap";
import { JumlahPenerimaBantuan } from "@/Enums/TJSL/JumlahPenerimaBantuan";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useState, useEffect } from "react";
import Select from "react-dropdown-select";
import axios from "axios";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";

// Dynamically build section map from stakeholderOptions
const getStakeholderSectionMap = (options: any[]) => {
    const map: Record<string, string> = {};
    options.forEach((opt) => {
        // Use .section if available, fallback to .nama or .name if needed
        if (opt && opt.value && opt.label) {
            map[opt.value] = opt.label;
        }
    });

    return map;
};

const Edit = () => {
    const { props } = usePage();

    const [selectedStakeholder, setSelectedStakeholder] = useState("");
    const [stakeholderList, setStakeholderList] = useState<any[]>([]);
    // Add state for selected stakeholder details
    const [selectedStakeholderDetails, setSelectedStakeholderDetails] =
        useState<any>(null);
    // Add state for lembaga penerima detail
    const [lembagaPenerimaDetail, setLembagaPenerimaDetail] =
        useState<any>(null);

    // Centralized form state separated into 3 sections
    const [form, setForm] = useState({
        stakeholder: {
            stakeholder_pengusul: "",
            stakeholder_selected: [{ id: 0, value: "" }], // <-- NEW: array for select
            nama_pic: "",
            nomor_kontak_narahubung: "",
            komisi: "",
            nama_pengusul: "",
            nama_narahubung: "",
            email_narahubung: "",
            jabatan: "",
            wilayah: "",
            nama_partai: "",
            email: "",
            stakeholder_id: null,
        },
        lembagaPenerimaBantuan: {
            lembaga_penerima_bantuan: [{ id: 0, value: "" }],
            nama_pic: "",
            email_lembaga_penerima_bantuan: "",
            alamat_penerima_bantuan: "",
            npwp_lembaga_penerima_bantuan: "",
            nib_lembaga_penerima_bantuan: "",
        },
        proposal: {
            stakeholder_id: null,
            stakeholder_pengusul: null,
            lembaga_penerima_bantuan_id: null,
            program_kegiatan: "",
            tahun: props.curentYear || "",
            no_proposal: props.uniqueCode || "",
            judul_proposal: "",
            tema_proposal: "",
            tanggal_proposal: new Date().toISOString().slice(0, 10),
            deskripsi: "",
            wilayah: "",
            jumlah_penerima_bantuan: "",
            jumlah_bantuan_yang_diajukan: "",
            email_pic_pt_smi: "",
            nama_pic_pt_smi: "",
            proposal_pic_id: null,
            dokumen_proposal: [],
        },
    });

    // Centralized error state, separated by section
    const [errors, setErrors] = useState({
        stakeholder: {},
        lembagaPenerimaBantuan: {},
        proposal: {},
    } as {
        stakeholder: { [key: string]: string | null };
        lembagaPenerimaBantuan: { [key: string]: string | null };
        proposal: { [key: string]: string | null };
    });

    // Helper to update form (now with section)
    const handleFormChange = (
        section: "stakeholder" | "lembagaPenerimaBantuan" | "proposal",
        field: string,
        value: any,
    ) => {
        setForm((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
        setErrors((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: null,
            },
        }));
    };

    // Required fields (adjust as needed)
    const requiredFields = [
        "stakeholder_pengusul",
        "tahun",
        "no_proposal",
        "lembaga_penerima_bantuan",
        "judul_proposal",
        "tema_proposal",
        "tanggal_proposal",
        "deskripsi",
        "wilayah",
        "jumlah_penerima_bantuan",
        "jumlah_bantuan_yang_diajukan",
        "email_pic_pt_smi",
        "nama_pic_pt_smi",
        "dokumen_proposal",
        "stakeholder_id",
        "lembaga_penerima_bantuan_id",
        "program_kegiatan",
    ];

    const requiredFielDraft = ["no_proposal", "tahun"];

    // Set error for a field (now with section)
    const setFieldError = (
        section: "stakeholder" | "lembagaPenerimaBantuan" | "proposal",
        field: string,
        message: string | null,
    ) => {
        setErrors((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: message,
            },
        }));
    };

    // Stakeholder-specific required fields
    useEffect(() => {
        // Reset stakeholder-specific fields on change
        setForm((prev) => ({
            ...prev,
            stakeholder: {
                ...prev.stakeholder,
                nama_pic: "",
                nomor_kontak_narahubung: "",
                komisi: "",
                nama_pengusul: "",
                nama_partai: "",
                stakeholder_id: null,
                email_narahubung: "",
                nama_narahubung: "",
                jabatan: "",
                wilayah: "",
                email: "",
            },
            proposal: {
                ...prev.proposal,
                stakeholder_id: null,
            },
        }));
        setStakeholderList([]); // Reset the list so Select is empty until new fetch
        setSelectedStakeholderDetails(null); // Reset details
        // Optionally, reset errors for stakeholder section
        setErrors((prev) => ({
            ...prev,
            stakeholder: {},
            proposal: {
                ...prev.proposal,
                stakeholder_id: null,
            },
        }));
    }, [selectedStakeholder]);

    // Pastikan selalu array
    const temaOptions = Array.isArray(props.tema) ? props.tema : [];
    const wilayahOptions = Array.isArray(props.wilayah) ? props.wilayah : [];
    const stakeholderOptions = Array.isArray(props.stakeholders)
        ? props.stakeholders
        : [];

    const lembagaPenerimaOptions = Array.isArray(props.lembagaPenerimaBantuan)
        ? props.lembagaPenerimaBantuan
        : [];

    // Build section map dynamically
    const STAKEHOLDER_SECTION_MAP =
        getStakeholderSectionMap(stakeholderOptions);

    // Function to fetch stakeholder list from backend API
    const fetchStakeholderList = async () => {
        try {
            const response = await axios.post(
                `${EndPointRouteTJSL.ProposalStakeholder}`,
                {
                    sectionMap: selectedStakeholder,
                },
            );
            setStakeholderList(response.data);
        } catch (error) {
            setStakeholderList([]);
        }
    };

    // Optionally fetch on mount or when needed
    useEffect(() => {
        fetchStakeholderList();
    }, [selectedStakeholder]);

    // Fetch stakeholder details by id
    const fetchStakeholderDetails = async (stakeholderId: string | number) => {
        if (!stakeholderId) {
            setSelectedStakeholderDetails(null);
            return;
        }
        try {
            const response = await axios.get(
                `${EndPointRouteTJSL.ProposaStakeholderDetail}/${stakeholderId}`,
            );
            setSelectedStakeholderDetails(response.data);

            // Populate form fields based on section
            const section = STAKEHOLDER_SECTION_MAP[selectedStakeholder];
            const detail = response.data || {};
            if (
                section === "DPR" ||
                section === "DPD" ||
                section === "Internal"
            ) {
                setForm((prev) => ({
                    ...prev,
                    stakeholder: {
                        ...prev.stakeholder,
                        nama_pengusul: detail.nama_pengusul || "",
                        komisi: detail.komisi || "",
                        nama_partai: detail.nama_partai || "",
                        nama_narahubung: detail.nama_narahubung || "",
                        nomor_kontak_narahubung:
                            detail.nomor_kontak_narahubung || "",
                        stakeholder_id: stakeholderId,
                        email_narahubung: detail.email_narahubung || "",
                        wilayah: detail.nama_wilayah || "",
                        jabatan: detail.jabatan || "",
                    },
                }));
            } else if (section === "Kemenkeu") {
                setForm((prev) => ({
                    ...prev,
                    stakeholder: {
                        ...prev.stakeholder,
                        nama_pengusul: detail.nama_pengusul || "",
                        komisi: detail.jabatan || "",
                        nama_narahubung: detail.nama_narahubung || "",
                        nomor_kontak_narahubung:
                            detail.nomor_kontak_narahubung || "",
                        nama_partai: detail.nama_partai || "",
                        stakeholder_id: stakeholderId,
                        jabatan: detail.jabatan || "",
                        email_narahubung: detail.email_narahubung || "",
                    },
                }));
            } else if (section === "Lembaga Pemerintah") {
                setForm((prev) => ({
                    ...prev,
                    stakeholder: {
                        ...prev.stakeholder,
                        nama_pengusul: detail.nama_pengusul || "",
                        nama_narahubung: detail.nama_narahubung || "",
                        nama_partai: detail.nama_partai || "",
                        komisi: detail.nama_pengusul || "",
                        stakeholder_id: stakeholderId,
                        nomor_kontak_narahubung:
                            detail.nomor_kontak_narahubung || "",
                        email_narahubung: detail.email_narahubung || "",
                    },
                }));
            } else if (section === "Pemda") {
                setForm((prev) => ({
                    ...prev,
                    stakeholder: {
                        ...prev.stakeholder,
                        nama_pengusul: detail.nama_pengusul || "",
                        nama_partai: detail.nama_partai || "",
                        komisi: detail.nama_pengusul || "",
                        stakeholder_id: stakeholderId,
                        jabatan: detail.jabatan || "",
                        nomor_kontak_narahubung:
                            detail.nomor_kontak_narahubung || "",
                        email_narahubung: detail.email_narahubung || "",
                    },
                }));
            } else if (
                section === "Lembaga Pendidikan" ||
                section === "NGO/Yayasan"
            ) {
                setForm((prev) => ({
                    ...prev,
                    stakeholder: {
                        ...prev.stakeholder,
                        nama_pengusul: detail.nama_pengusul || "",
                        nama_partai: detail.nama_partai || "",
                        stakeholder_id: stakeholderId,
                        nama_narahubung: detail.nama_narahubung || "",
                        nomor_kontak_narahubung:
                            detail.nomor_kontak_narahubung || "",
                        email_narahubung: detail.email_narahubung || "",
                    },
                }));
            } else {
                setForm((prev) => ({
                    ...prev,
                    stakeholder: {
                        ...prev.stakeholder,
                        nama_pengusul: detail.nama_pengusul || "",
                        komisi: detail.komisi || "",
                        nama_partai: detail.nama_partai || "",
                        nama_narahubung: detail.nama_narahubung || "",
                        nomor_kontak_pic: detail.nomor_kontak_narahubung || "",
                        stakeholder_id: stakeholderId,
                        nomor_kontak_narahubung:
                            detail.nomor_kontak_narahubung || "",
                        email_narahubung: detail.email_narahubung || "",
                        jabatan: detail.jabatan || "",
                    },
                }));
            }
        } catch (error) {
            setSelectedStakeholderDetails(null);
        }
    };

    // Helper to render the correct section
    const renderStakeholderSection = () => {
        const section = STAKEHOLDER_SECTION_MAP[selectedStakeholder];

        if (!section) {
            return null;
        }

        // Helper for Select onChange
        const handleStakeholderSelectChange = (selected: any[]) => {
            let id = null;
            if (selected && selected.length > 0) {
                id = selected[0].id ?? selected[0].value;
                setForm((prev) => ({
                    ...prev,
                    stakeholder: {
                        ...prev.stakeholder,
                        stakeholder_selected: [
                            {
                                id: selected[0].id ?? selected[0].value,
                                value: selected[0].value ?? selected[0].id,
                                label:
                                    selected[0].label ??
                                    selected[0].value ??
                                    selected[0].id,
                            },
                        ],
                        stakeholder_id: id,
                    },
                    proposal: {
                        ...prev.proposal,
                        stakeholder_id: id,
                    },
                }));
                fetchStakeholderDetails(id);
            } else {
                setForm((prev) => ({
                    ...prev,
                    stakeholder: {
                        ...prev.stakeholder,
                        stakeholder_selected: [{ id: 0, value: "" }],
                        stakeholder_id: "",
                    },
                    proposal: {
                        ...prev.proposal,
                        stakeholder_id: "",
                    },
                }));
                setSelectedStakeholderDetails(null);
            }
        };

        // Helper for Select value (always array)
        const getStakeholderSelectValue = () => {
            const selected =
                form.stakeholder.stakeholder_selected &&
                form.stakeholder.stakeholder_selected[0]
                    ? form.stakeholder.stakeholder_selected[0]
                    : null;
            if (!selected || !selected.value) return [];
            // Find the matching option from options to ensure label/value consistency
            const found = stakeholderList.find(
                (item) =>
                    String(item.id) === String(selected.id) ||
                    String(item.value) === String(selected.value),
            );
            if (found) {
                return [
                    {
                        id: found.id,
                        value: found.value ?? found.id,
                        label: found.label ?? found.value ?? found.id,
                    },
                ];
            }
            // fallback to whatever is in state
            return [selected];
        };

        switch (section) {
            case "DPR":
                return (
                    <>
                        {/* DPR */}
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>Nama Pengusul</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Nama Pengusul"
                                        values={getStakeholderSelectValue()}
                                        onChange={handleStakeholderSelectChange}
                                        options={stakeholderList}
                                        valueField="id"
                                        labelField="value"
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        className={`${
                                            errors.stakeholder.stakeholder_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.proposal.stakeholder_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Nama Pengusul" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="komisi"
                                    label="Komisi"
                                    placeholder="Masukkan komisi"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "stakeholder",
                                            "tahun",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.stakeholder.komisi as string}
                                    errorMessage={errors.stakeholder.komisi}
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nama_partai"
                                    label="Nama Partai"
                                    placeholder="Masukkan nama partai"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder.nama_partai as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_partai
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nama_narahubung"
                                    label="Nama Narahubung"
                                    placeholder="Masukkan nama narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nama_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nomor_kontak_narahubung"
                                    label="Nomor Kontak Narahubung"
                                    placeholder="Masukkan nomor kontak narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nomor_kontak_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder
                                            .nomor_kontak_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="email"
                                    label="Email"
                                    placeholder="Masukkan email"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .email_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.email_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                    </>
                );
            case "DPD":
                return (
                    <>
                        {/* DPD */}
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>Nama Pengusul</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Nama Pengusul"
                                        values={getStakeholderSelectValue()}
                                        onChange={handleStakeholderSelectChange}
                                        options={stakeholderList}
                                        valueField="id"
                                        labelField="value"
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        className={`${
                                            errors.proposal.stakeholder_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.proposal.stakeholder_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Nama Pengusul" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nama_wilayah"
                                    label="Nama Wilayah"
                                    placeholder="Masukkan nama wilayah"
                                    type="text"
                                    required={true}
                                    value={form.stakeholder.wilayah as string}
                                    errorMessage={errors.stakeholder.wilayah}
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nama_partai"
                                    label="Nama Partai"
                                    placeholder="Masukkan nama partai"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder.nama_partai as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_partai
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nama_narahubung"
                                    label="Nama Narahubung"
                                    placeholder="Masukkan nama narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nama_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nomor_kontak_narahubung"
                                    label="Nomor Kontak Narahubung"
                                    placeholder="Masukkan nomor kontak narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nomor_kontak_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder
                                            .nomor_kontak_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="email"
                                    label="Email"
                                    placeholder="Masukkan email"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .email_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.email_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                    </>
                );
            case "Kemenkeu":
                return (
                    <>
                        {/* Kemenkeu */}
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>Nama Pengusul Kemenkeu</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Nama Pengusul Kemenkeu"
                                        values={getStakeholderSelectValue()}
                                        onChange={handleStakeholderSelectChange}
                                        options={stakeholderList}
                                        valueField="id"
                                        labelField="value"
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        className={`${
                                            errors.stakeholder.stakeholder_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.stakeholder.stakeholder_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Nama Pengusul Kemenkeu" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="jabatan"
                                    label="Jabatan"
                                    placeholder="Masukkan jabatan"
                                    type="text"
                                    required={true}
                                    value={form.stakeholder.jabatan as string}
                                    errorMessage={errors.stakeholder.jabatan}
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nama_narahubung"
                                    label="Nama Narahubung"
                                    placeholder="Masukkan nama narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nama_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nomor_kontak_narahubung"
                                    label="Nomor Kontak Narahubung"
                                    placeholder="Masukkan nomor kontak narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nomor_kontak_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder
                                            .nomor_kontak_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="email"
                                    label="Email"
                                    placeholder="Masukkan email"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .email_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.email_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                    </>
                );
            case "Lembaga Pemerintah":
                return (
                    <>
                        {/* Lembaga Pemerintah */}
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>Nama Lembaga</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Nama Lembaga"
                                        values={getStakeholderSelectValue()}
                                        onChange={handleStakeholderSelectChange}
                                        options={stakeholderList}
                                        valueField="id"
                                        labelField="value"
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        className={`${
                                            errors.stakeholder.stakholder_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.stakeholder.stakeholder_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Nama Lembaga" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nama_pengusul"
                                    label="Nama Pengusul"
                                    placeholder="Masukkan nama pengusul"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder.nama_pengusul as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_pengusul
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nama_narahubung"
                                    label="Nama Narahubung"
                                    placeholder="Masukkan nama narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nama_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nomor_kontak_narahubung"
                                    label="Nomor Kontak Narahubung"
                                    placeholder="Masukkan nomor kontak narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nomor_kontak_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder
                                            .nomor_kontak_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="email"
                                    label="Email"
                                    placeholder="Masukkan email"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .email_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.email_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                    </>
                );
            case "Pemda":
                return (
                    <>
                        {/* PEMDA */}
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>
                                            Pemerintah Daerah
                                            (Kota/Kabupaten/Provinsi)
                                        </span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Pemerintah Daerah"
                                        values={getStakeholderSelectValue()}
                                        onChange={handleStakeholderSelectChange}
                                        options={stakeholderList}
                                        valueField="id"
                                        labelField="value"
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        className={`${
                                            errors.stakeholder.stakeholder_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.stakeholder.stakeholder_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Nama Pemda" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nama_pengusul"
                                    label="Nama Pengusul"
                                    placeholder="Masukkan nama pengusul"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder.nama_pengusul as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_pengusul
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="jabatan"
                                    label="Jabatan"
                                    placeholder="Masukkan jabatan"
                                    type="text"
                                    required={true}
                                    value={form.stakeholder.jabatan as string}
                                    errorMessage={errors.stakeholder.jabatan}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nama_narahubung"
                                    label="Nama Narahubung"
                                    placeholder="Masukkan nama narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder.nama_pengusul as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_pengusul
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nomor_kontak_narahubung"
                                    label="Nomor Kontak Narahubung"
                                    placeholder="Masukkan nomor kontak narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nomor_kontak_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder
                                            .nomor_kontak_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="email"
                                    label="Email"
                                    placeholder="Masukkan email"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .email_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.email_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                    </>
                );
            case "Lembaga Pendidikan":
                return (
                    <>
                        {/* Lembaga Pendidikan */}
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>Nama Lembaga</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Nama Lembaga"
                                        values={getStakeholderSelectValue()}
                                        onChange={handleStakeholderSelectChange}
                                        options={stakeholderList}
                                        valueField="id"
                                        labelField="value"
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        className={`${
                                            errors.stakeholder.stakeholder_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.stakeholder.stakeholder_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Nama Lembaga" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nama_narahubung"
                                    label="Nama Narahubung"
                                    placeholder="Masukkan nama narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nama_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nomor_kontak_narahubung"
                                    label="Nomor Kontak Narahubung"
                                    placeholder="Masukkan nomor kontak narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nomor_kontak_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder
                                            .nomor_kontak_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="email"
                                    label="Email"
                                    placeholder="Masukkan email"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .email_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.email_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                    </>
                );
            case "NGO/Yayasan":
                return (
                    <>
                        {/* NGO / Yayasan */}
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>Nama Lembaga</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Nama Lembaga"
                                        values={getStakeholderSelectValue()}
                                        onChange={handleStakeholderSelectChange}
                                        options={stakeholderList}
                                        valueField="id"
                                        labelField="value"
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        className={`${
                                            errors.stakeholder.stakeholder_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.stakeholder.stakeholder_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Nama Lembaga" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nama_narahubung"
                                    label="Nama Narahubung"
                                    placeholder="Masukkan nama narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nama_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nomor_kontak_narahubung"
                                    label="Nomor Kontak Narahubung"
                                    placeholder="Masukkan nomor kontak narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nomor_kontak_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder
                                            .nomor_kontak_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="email"
                                    label="Email"
                                    placeholder="Masukkan email"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .email_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.email_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                    </>
                );
            case "Internal":
                return (
                    <>
                        {/* Internal */}
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>Nama Pengusul</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Nama Pengusul"
                                        values={getStakeholderSelectValue()}
                                        onChange={handleStakeholderSelectChange}
                                        options={stakeholderList}
                                        valueField="id"
                                        labelField="value"
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        className={`${
                                            errors.stakeholder.stakeholder_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.stakeholder.stakeholder_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Nama Pengusul" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="jabatan"
                                    label="Jabatan"
                                    placeholder="Masukkan nama jabatan"
                                    type="text"
                                    required={true}
                                    value={form.stakeholder.jabatan as string}
                                    errorMessage={errors.stakeholder.jabatan}
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nama_narahubung"
                                    label="Nama Narahubung"
                                    placeholder="Masukkan nama narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nama_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nomor_kontak_narahubung"
                                    label="Nomor Kontak Narahubung"
                                    placeholder="Masukkan nomor kontak narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder.nama_pengusul as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_pengusul
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="email"
                                    label="Email"
                                    placeholder="Masukkan email"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .email_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.email_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                    </>
                );
            default:
                return (
                    <>
                        {/* Lainnya */}
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>Nama Pengusul</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Nama Pengusul"
                                        values={getStakeholderSelectValue()}
                                        onChange={handleStakeholderSelectChange}
                                        options={stakeholderList}
                                        valueField="id"
                                        labelField="value"
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        className={`${
                                            errors.stakeholder.stakeholder_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.stakeholder.stakeholder_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Nama Pengusul" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="nama_narahubung"
                                    label="Nama Narahubung"
                                    placeholder="Masukkan Narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nama_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.nama_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center mb-3">
                            <div className="col-6">
                                <InputForm
                                    name="nomor_kontak_narahubung"
                                    label="Nomor Kontak Narahubung"
                                    placeholder="Masukkan nomor kontak narahubung"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .nomor_kontak_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder
                                            .nomor_kontak_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6">
                                <InputForm
                                    name="email"
                                    label="Email"
                                    placeholder="Masukkan email"
                                    type="text"
                                    required={true}
                                    value={
                                        form.stakeholder
                                            .email_narahubung as string
                                    }
                                    errorMessage={
                                        errors.stakeholder.email_narahubung
                                    }
                                    readOnly={true}
                                />
                            </div>
                        </div>
                    </>
                );
        }
    };

    // Helper to flatten form for validation
    const getFlatForm = (formObj: typeof form) => ({
        ...formObj.stakeholder,
        ...formObj.lembagaPenerimaBantuan,
        ...formObj.proposal,
    });

    // Fetch lembaga penerima detail by id
    const fetchLembagaPenerimaDetail = async (id: number) => {
        if (!id) {
            setLembagaPenerimaDetail(null);
            // Reset form fields
            setForm((prev) => ({
                ...prev,
                lembagaPenerimaBantuan: {
                    ...prev.lembagaPenerimaBantuan,
                    nama_pic: "",
                    email_lembaga_penerima_bantuan: "",
                    alamat_penerima_bantuan: "",
                    npwp_lembaga_penerima_bantuan: "",
                    nib_lembaga_penerima_bantuan: "",
                },
            }));

            setForm((prev) => ({
                ...prev,
                proposal: {
                    ...prev.proposal,
                    lembaga_penerima_bantuan_id: "",
                },
            }));
            return;
        }
        try {
            const res = await axios.get(
                `${EndPointRouteTJSL.ProposalLembagaPenerimaDetail}/${id}`,
            );
            setLembagaPenerimaDetail(res.data);
            // Populate form fields
            setForm((prev) => ({
                ...prev,
                lembagaPenerimaBantuan: {
                    ...prev.lembagaPenerimaBantuan,
                    nama_pic: res.data.nama_pic || "",
                    email_lembaga_penerima_bantuan: res.data.email || "",
                    alamat_penerima_bantuan: res.data.alamat || "",
                    npwp_lembaga_penerima_bantuan: res.data.npwp || "",
                    nib_lembaga_penerima_bantuan: res.data.nib || "",
                },
            }));

            setForm((prev) => ({
                ...prev,
                proposal: {
                    ...prev.proposal,
                    lembaga_penerima_bantuan_id: id,
                },
            }));
        } catch {
            setLembagaPenerimaDetail(null);
            setForm((prev) => ({
                ...prev,
                lembagaPenerimaBantuan: {
                    ...prev.lembagaPenerimaBantuan,
                    nama_pic: "",
                    email_lembaga_penerima_bantuan: "",
                    alamat_penerima_bantuan: "",
                    npwp_lembaga_penerima_bantuan: "",
                    nib_lembaga_penerima_bantuan: "",
                },
            }));

            setForm((prev) => ({
                ...prev,
                proposal: {
                    ...prev.proposal,
                    lembaga_penerima_bantuan_id: "",
                },
            }));
        }
    };

    // Initialize form state with props.form if available (edit mode)
    // Define a type for the form structure
    type FormType = typeof form;

    useEffect(() => {
        const formData = props.form as FormType | undefined;
        if (formData) {
            // Patch: convert stakeholder_id to stakeholder_selected array
            let stakeholder_selected = [{ id: 0, value: "" }];
            if (formData.stakeholder?.stakeholder_id) {
                const found = stakeholderList.find(
                    (item) =>
                        String(item.id) ===
                        String(formData.stakeholder.stakeholder_id),
                );
                if (found) {
                    stakeholder_selected = [
                        {
                            id: found.id,
                            value: found.value ?? found.id,
                            // label: found.label ?? found.value ?? found.id,
                        },
                    ];
                } else {
                    stakeholder_selected = [
                        {
                            id: formData.stakeholder.stakeholder_id,
                            value: formData.stakeholder.stakeholder_id,
                            // label:
                            //     formData.stakeholder.nama_pengusul ||
                            //     formData.stakeholder.stakeholder_id,
                        },
                    ];
                }
            }
            setForm({
                ...formData,
                stakeholder: {
                    ...formData.stakeholder,
                    stakeholder_selected,
                },
            });
            setSelectedStakeholder(
                formData.stakeholder?.stakeholder_pengusul
                    ? String(formData.stakeholder.stakeholder_pengusul)
                    : "",
            );
            if (
                formData.stakeholder?.stakeholder_id &&
                formData.stakeholder.stakeholder_id !== "0"
            ) {
                fetchStakeholderDetails(formData.stakeholder.stakeholder_id);
            }
        }
    }, [props.form, stakeholderList]);

    // Helper to get the selected value for Lembaga Penerima Bantuan select
    const getLembagaPenerimaSelectValue = () => {
        const selected =
            form.lembagaPenerimaBantuan.lembaga_penerima_bantuan &&
            form.lembagaPenerimaBantuan.lembaga_penerima_bantuan[0]
                ? form.lembagaPenerimaBantuan.lembaga_penerima_bantuan[0]
                : null;
        if (!selected || !selected.value) return [];
        // Find the matching option from options to ensure label/value consistency
        const found = lembagaPenerimaOptions.find(
            (item) =>
                String(item.value) === String(selected.id) ||
                String(item.value) === String(selected.value),
        );
        if (found) {
            return [
                {
                    id: found.value,
                    value: found.value,
                    label: found.label,
                },
            ];
        }
        // fallback to whatever is in state
        return [selected];
    };

    // Add a helper to determine if draft button should show
    const isDraftStatus = props.status == 1 || props.status == 2 ? true : false;

    return (
        <>
            <MainTJSL
                header="Proposal"
                title="Daftar Proposal"
                secondTitle={["Lihat Detil Proposal", "Edit Proposal"]}
                titleLinks={[
                    RouteTJSL.Proposal,
                    `${RouteTJSL.DetailProposal}/${props.proposalId}`,
                ]}
            >
                <CardForm formTitle="Edit Proposal">
                    {/* Stakeholder */}
                    <CardCollapse title="Stakeholder Pengusul">
                        <div className="row">
                            <div className="col-12 mb-1">
                                <SelectForm
                                    label="Stakeholder Pengusul"
                                    placeholderOptions="Pilih Stakeholder Pengusul"
                                    items={stakeholderOptions}
                                    onChange={(v: any) => {
                                        // v can be id or object depending on SelectForm implementation
                                        // Try to always set id as string
                                        let id = "";
                                        if (v && typeof v === "object") {
                                            id = v.id ? String(v.id) : "";
                                        } else if (v != null) {
                                            id = String(v);
                                        }
                                        setSelectedStakeholder(id);
                                        handleFormChange(
                                            "stakeholder",
                                            "stakeholder_pengusul",
                                            id,
                                        );

                                        handleFormChange(
                                            "proposal",
                                            "stakeholder_pengusul",
                                            id,
                                        );
                                        // Reset stakeholder_selected when changing pengusul
                                        setForm((prev) => ({
                                            ...prev,
                                            stakeholder: {
                                                ...prev.stakeholder,
                                                stakeholder_selected: [
                                                    { id: 0, value: "" },
                                                ],
                                                stakeholder_id: null,
                                            },
                                            proposal: {
                                                ...prev.proposal,
                                                stakeholder_id: null,
                                            },
                                        }));
                                    }}
                                    required={true}
                                    value={
                                        form.stakeholder.stakeholder_pengusul
                                    }
                                    errorMessage={
                                        errors.proposal.stakeholder_pengusul
                                    }
                                />
                            </div>
                        </div>
                        {/* Only render the selected section */}
                        {selectedStakeholder && (
                            <>
                                <div
                                    className="col-12 px-1 mb-1 text-center"
                                    style={{
                                        overflow: "hidden",
                                        paddingLeft: "1.1em",
                                    }}
                                >
                                    <svg
                                        width="100%"
                                        height="1"
                                        viewBox="0.5 0 90 1.6"
                                        preserveAspectRatio="none"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <line
                                            y1="0.5"
                                            x2="100"
                                            y2="0.5"
                                            stroke="#C6C6C9"
                                            strokeDasharray="1 1"
                                        />
                                    </svg>
                                </div>
                            </>
                        )}
                        {renderStakeholderSection()}
                    </CardCollapse>

                    {/* Lembaga Penerima Bantuan */}
                    <CardCollapse title="Lembaga Penerima Bantuan">
                        <div className="row">
                            <div className="col-12">
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>Lembaga Penerima Bantuan</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Lembaga Penerima Bantuan"
                                        values={getLembagaPenerimaSelectValue()}
                                        onChange={(selected) => {
                                            let id = 0;
                                            if (
                                                selected &&
                                                selected.length > 0
                                            ) {
                                                id = selected[0].value;
                                                handleFormChange(
                                                    "lembagaPenerimaBantuan",
                                                    "lembaga_penerima_bantuan",
                                                    [
                                                        {
                                                            id: selected[0]
                                                                .value,
                                                            value: selected[0]
                                                                .value,
                                                            label: selected[0]
                                                                .label,
                                                        },
                                                    ],
                                                );
                                            } else {
                                                handleFormChange(
                                                    "lembagaPenerimaBantuan",
                                                    "lembaga_penerima_bantuan",
                                                    [{ id: 0, value: "" }],
                                                );
                                            }
                                            fetchLembagaPenerimaDetail(id);
                                        }}
                                        options={lembagaPenerimaOptions}
                                        required={true}
                                        loading={false}
                                        clearOnBlur={true}
                                        style={{
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                        }}
                                        labelField="label"
                                        valueField="value"
                                        className={`${
                                            errors.proposal
                                                .lembaga_penerima_bantuan_id
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.proposal
                                        .lembaga_penerima_bantuan_id && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Lembaga Penerima Bantuan"
                                            dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        {/* Lembaga Penerima Bantuan Section */}
                        {form.lembagaPenerimaBantuan.lembaga_penerima_bantuan &&
                            form.lembagaPenerimaBantuan
                                .lembaga_penerima_bantuan[0]?.value && (
                                <>
                                    <div
                                        className="col-12 px-1 mb-1 text-center"
                                        style={{
                                            overflow: "hidden",
                                            paddingLeft: "1.1em",
                                        }}
                                    >
                                        <svg
                                            width="100%"
                                            height="1"
                                            viewBox="0.5 0 90 1.6"
                                            preserveAspectRatio="none"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <line
                                                y1="0.5"
                                                x2="100"
                                                y2="0.5"
                                                stroke="#C6C6C9"
                                                strokeDasharray="1 1"
                                            />
                                        </svg>
                                    </div>

                                    <div className="row justify-content-center mb-3">
                                        <div className="col-6">
                                            <InputForm
                                                name="nama_pic"
                                                label="Nama PIC"
                                                placeholder="Masukkan nama PIC"
                                                type="text"
                                                required={true}
                                                value={
                                                    form.lembagaPenerimaBantuan
                                                        .nama_pic
                                                }
                                                readOnly={true}
                                            />
                                        </div>
                                        <div className="col-6">
                                            <InputForm
                                                name="email_lembaga_penerima_bantuan"
                                                label="Email Lembaga Penerima Bantuan"
                                                placeholder="Masukkan Email Lembaga Penerima Bantuan"
                                                type="text"
                                                required={true}
                                                value={
                                                    form.lembagaPenerimaBantuan
                                                        .email_lembaga_penerima_bantuan
                                                }
                                                readOnly={true}
                                            />
                                        </div>
                                    </div>

                                    <div className="row justify-content-center mb-3">
                                        <div className="col-12">
                                            <InputForm
                                                name="alamat_penerima_bantuan"
                                                label="Alamat Penerima Bantuan"
                                                placeholder="Masukkan Alamat Penerima Bantuan"
                                                type="text"
                                                required={true}
                                                value={
                                                    form.lembagaPenerimaBantuan
                                                        .alamat_penerima_bantuan
                                                }
                                                readOnly={true}
                                            />
                                        </div>
                                    </div>

                                    <div className="row justify-content-center">
                                        <div className="col-6">
                                            <InputForm
                                                name="npwp_lembaga_penerima_bantuan"
                                                label="NPWP Lembaga Penerima Bantuan"
                                                placeholder="Masukkan Lembaga Penerima Bantuan"
                                                type="text"
                                                required={true}
                                                value={
                                                    form.lembagaPenerimaBantuan
                                                        .npwp_lembaga_penerima_bantuan
                                                }
                                                readOnly={true}
                                            />
                                        </div>
                                        <div className="col-6">
                                            <InputForm
                                                name="nib_lembaga_penerima_bantuan"
                                                label="NIB Lembaga Penerima Bantuan"
                                                placeholder="Masukkan NIB Lembaga Penerima Bantuan"
                                                type="text"
                                                required={true}
                                                value={
                                                    form.lembagaPenerimaBantuan
                                                        .nib_lembaga_penerima_bantuan
                                                }
                                                readOnly={true}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}
                    </CardCollapse>

                    {/* Proposal */}
                    <CardCollapse title="Proposal">
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="tahun"
                                    label="Tahun Usulan Proposal"
                                    placeholder="Masukkan tahun usulan proposal"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange("proposal", "tahun", v)
                                    }
                                    required={true}
                                    value={form.proposal.tahun as string}
                                    errorMessage={errors.proposal.tahun}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="no_proposal"
                                    label="Nomor Proposal"
                                    placeholder="Masukkan nomor proposal"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "no_proposal",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.proposal.no_proposal as string}
                                    errorMessage={errors.proposal.no_proposal}
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 mb-3">
                                <InputForm
                                    name="judul"
                                    label="Judul Proposal"
                                    placeholder="Masukkan judul proposal"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "judul_proposal",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.proposal.judul_proposal}
                                    errorMessage={
                                        errors.proposal.judul_proposal
                                    }
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <SelectForm
                                    label="Tema Proposal"
                                    placeholderOptions="Pilih tema proposal"
                                    items={temaOptions}
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "tema_proposal",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.proposal.tema_proposal}
                                    errorMessage={errors.proposal.tema_proposal}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="tanggal_proposal"
                                    label="Tanggal Proposal"
                                    placeholder="Masukkan tanggal proposal"
                                    type="date"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "tanggal_proposal",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.proposal.tanggal_proposal}
                                    errorMessage={
                                        errors.proposal.tanggal_proposal
                                    }
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 mb-3">
                                <TextAreaForm
                                    label="Deskripsi Singkat Proposal"
                                    placeholder="Masukkan deskripsi singkat proposal"
                                    value={form.proposal.deskripsi}
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "deskripsi",
                                            v,
                                        )
                                    }
                                    required={true}
                                    name="deskripsi"
                                    errorMessage={errors.proposal.deskripsi}
                                    maxLength={500}
                                    rows={5}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <SelectForm
                                    label="Wilayah"
                                    placeholderOptions="Pilih Wilayah"
                                    items={wilayahOptions}
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "wilayah",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.proposal.wilayah}
                                    errorMessage={errors.proposal.wilayah}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <SelectForm
                                    label="Jumlah Penerima Bantuan"
                                    placeholderOptions="Pilih Jumlah Penerima Bantuan"
                                    items={JumlahPenerimaBantuan}
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "jumlah_penerima_bantuan",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={
                                        form.proposal.jumlah_penerima_bantuan
                                    }
                                    errorMessage={
                                        errors.proposal.jumlah_penerima_bantuan
                                    }
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <InputDecimalNumber
                                    name="jumlah_bantuan_yang_diajukan"
                                    label="Jumlah Bantuan Yang Diajukan"
                                    placeholder="Masukkan jumlah bantuan yang diajukan"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "jumlah_bantuan_yang_diajukan",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={
                                        form.proposal
                                            .jumlah_bantuan_yang_diajukan
                                    }
                                    errorMessage={
                                        errors.proposal
                                            .jumlah_bantuan_yang_diajukan
                                    }
                                    withBadge={true}
                                    badge="Rp"
                                    badgePosition="front"
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <SearchLdap
                                    name="email_pic_pt_smi"
                                    label="Email PIC PT SMI"
                                    placeholder="Masukkan email PIC PT SMI"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "email_pic_pt_smi",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.proposal.email_pic_pt_smi}
                                    errorMessage={
                                        errors.proposal.email_pic_pt_smi
                                    }
                                    syncApiUrl={EndPointRouteTJSL.ProposalLdap}
                                    onSyncSuccess={(data, id) => {
                                        if (data && (data.nama || data.name)) {
                                            handleFormChange(
                                                "proposal",
                                                "nama_pic_pt_smi",
                                                data.nama || data.name,
                                            );
                                        } else {
                                            handleFormChange(
                                                "proposal",
                                                "nama_pic_pt_smi",
                                                "",
                                            );
                                        }
                                        handleFormChange(
                                            "proposal",
                                            "proposal_pic_id",
                                            id ?? null,
                                        );
                                    }}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="nama_pic_pt_smi"
                                    label="Nama PIC PT SMI"
                                    placeholder="Masukkan nama PIC PT SMI"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "nama_pic_pt_smi",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.proposal.nama_pic_pt_smi}
                                    errorMessage={
                                        errors.proposal.nama_pic_pt_smi
                                    }
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="program_kegiatan"
                                    label="Program Kegiatan"
                                    placeholder="Masukkan program kegiatan"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "proposal",
                                            "program_kegiatan",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.proposal.program_kegiatan}
                                    errorMessage={
                                        errors.proposal.program_kegiatan
                                    }
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <FileInputForms
                                    label="Upload File Proposal"
                                    placeholder={"Masukkan file proposal"}
                                    onChange={(files) =>
                                        handleFormChange(
                                            "proposal",
                                            "dokumen_proposal",
                                            files,
                                        )
                                    }
                                    value={form.proposal.dokumen_proposal}
                                    customAcceptedTypes={".pdf,.jpg,.jpeg,.png"}
                                    required={true}
                                    errorMessage={
                                        errors.proposal.dokumen_proposal
                                    }
                                    addClassLabel="text-primary-tjsl fs-8"
                                    addClassFile="fs-9"
                                    multiple={false}
                                />
                            </div>
                        </div>
                    </CardCollapse>

                    {/* Buttons */}
                    <div className="row">
                        <CancelButton addClass="mr-2 ml-3" />
                        {isDraftStatus && (
                            <DraftButton
                                url={EndPointRouteTJSL.ProposalUpdate}
                                addClass="mr-2"
                                data={{
                                    id: props.proposalId,
                                    form: getFlatForm(form),
                                    status: 2,
                                    ...(props.proposalId
                                        ? { id: props.proposalId }
                                        : {}),
                                }}
                                requiredFields={requiredFielDraft}
                                setFieldError={(field, message) =>
                                    setFieldError("proposal", field, message)
                                }
                            />
                        )}
                        <SubmitButton
                            data={{
                                id: props.proposalId,
                                form: getFlatForm(form),
                                status: 3,
                                ...(props.proposalId
                                    ? { id: props.proposalId }
                                    : {}),
                            }}
                            url={EndPointRouteTJSL.ProposalUpdate}
                            requiredFields={requiredFields}
                            setFieldError={(field, message) =>
                                setFieldError("proposal", field, message)
                            }
                        />
                    </div>
                </CardForm>
            </MainTJSL>
        </>
    );
};

export default Edit;
