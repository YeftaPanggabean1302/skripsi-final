import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import CardCollapse from "@/Components/TJSL/Components/Cards/CardCollapse";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import InputFormWithSuggestion from "@/Components/TJSL/Components/Forms/InputFormWithSuggestion";
import LembagaPenerimaBantuanList from "@/Components/TJSL/Components/Forms/Proposal/LembagaPenerimaBantuanList";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import SearchLdap from "@/Components/TJSL/Components/LDAP/SearchLdap";
import { FraksiList } from "@/Enums/TJSL/FraksiList";
import { JumlahPenerimaBantuan } from "@/Enums/TJSL/JumlahPenerimaBantuan";
import { KementerianList } from "@/Enums/TJSL/KementerianList";
import { KomisiList } from "@/Enums/TJSL/KomisiList";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useState, useEffect } from "react";

const Stakeholder = [
    { value: "umum", label: "Umum" },
    { value: "kementerian", label: "Kementerian" },
    { value: "dpr", label: "DPR" },
];

const Create = () => {
    const { props } = usePage();
    const [selectedStakeholder, setSelectedStakeholder] = useState("");
    const [isLembagaSuggestionSelected, setIsLembagaSuggestionSelected] =
        useState(false);

    // Centralized form state
    const [form, setForm] = useState({
        stakeholder_pengusul: "",
        nama_yayasan_lembaga_kelompok_penyalur: { id: 0, value: "" },
        nama_pic: "",
        nomor_kontak_pic: "",
        komisi: "",
        nama_anggota_pengusul: "",
        fraksi: "",
        nama_lembaga_penyalur: { id: 0, value: "" },
        nama_pic_dpr: "",
        nomor_kontak_pic_dpr: "",
        kementerian: "",
        nama_pic_kementerian: "",
        nomor_kontak_kementerian: "",
        tahun: props.curentYear || "",
        nomor_proposal: props.uniqueCode || "",
        nama_lembaga_penyalur_bantuan: { id: 0, value: "" },
        email_lembaga_penyalur_bantuan: "",
        npwp_lembaga_penyalur_bantuan: "",
        nib_lembaga_penyalur_bantuan: "",
        lembaga_penerima_bantuan: [{ id: 0, value: "" }],
        judul_proposal: "",
        tema_proposal: "",
        tanggal_proposal: new Date().toISOString().slice(0, 10),
        deskripsi_proposal: "",
        wilayah: "",
        jumlah_penerima_bantuan: "",
        email_pic_pt_smi: "",
        nama_pic_pt_smi: "",
        proposal_pic_id: null, // Add this line
        dokumen_proposal: [],
    });

    // Centralized error state
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({});

    // Helper to update form
    const handleFormChange = (field: string, value: any) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: null }));
    };

    // For lembaga_penerima_bantuan (array)
    const handleLembagaPenerimaChange = (
        items: { id: number | string; value: string }[],
    ) => {
        // Ensure all ids are numbers
        const normalizedItems = items.map((item) => ({
            ...item,
            id: typeof item.id === "string" ? Number(item.id) : item.id,
        }));
        setForm((prev) => ({
            ...prev,
            lembaga_penerima_bantuan: normalizedItems,
        }));
        setErrors((prev) => ({ ...prev, lembaga_penerima_bantuan: null }));
    };

    // For dokumen_proposal (array)
    const handleDokumenProposalChange = (files: any[]) => {
        setForm((prev) => ({ ...prev, dokumen_proposal: files }));
        setErrors((prev) => ({ ...prev, dokumen_proposal: null }));
    };

    // Required fields (adjust as needed)
    const requiredFields = [
        "stakeholder_pengusul",
        "tahun",
        "nomor_proposal",
        "nama_lembaga_penyalur_bantuan",
        "email_lembaga_penyalur_bantuan",
        "npwp_lembaga_penyalur_bantuan",
        "nib_lembaga_penyalur_bantuan",
        "lembaga_penerima_bantuan",
        "judul_proposal",
        "tema_proposal",
        "tanggal_proposal",
        "deskripsi_proposal",
        "wilayah",
        "jumlah_penerima_bantuan",
        "email_pic_pt_smi",
        "nama_pic_pt_smi",
        "dokumen_proposal",
        // Add stakeholder-specific required fields below
    ];

    const requiredFielDraft = ["nomor_proposal", "tahun"];

    // Set error for a field
    const setFieldError = (field: string, message: string | null) => {
        setErrors((prev) => ({ ...prev, [field]: message }));
    };

    // Stakeholder-specific required fields
    useEffect(() => {
        // Reset stakeholder-specific fields on change
        setForm((prev) => ({
            ...prev,
            nama_yayasan_lembaga_kelompok_penyalur: { id: 0, value: "" },
            nama_pic: "",
            nomor_kontak_pic: "",
            komisi: "",
            nama_anggota_pengusul: "",
            fraksi: "",
            nama_lembaga_penyalur: { id: 0, value: "" },
            nama_pic_dpr: "",
            nomor_kontak_pic_dpr: "",
            kementerian: "",
            nama_pic_kementerian: "",
            nomor_kontak_kementerian: "",
        }));
    }, [selectedStakeholder]);

    // Pastikan selalu array
    const temaOptions = Array.isArray(props.tema) ? props.tema : [];
    const wilayahOptions = Array.isArray(props.wilayah) ? props.wilayah : [];

    return (
        <>
            <MainTJSL
                header="Proposal"
                title="Daftar Proposal"
                secondTitle="Tambah Baru Proposal"
                titleLinks={[RouteTJSL.Proposal]}
            >
                <CardForm formTitle="Tambah Baru Proposal">
                    {/* Stakeholder */}
                    <CardCollapse title="Stakeholder Pengusul">
                        <div className="row">
                            <div className="col-12 mb-3">
                                <SelectForm
                                    label="Stakeholder Pengusul"
                                    placeholderOptions="Pilih Stakeholder Pengusul"
                                    items={Stakeholder}
                                    onChange={(v) => {
                                        setSelectedStakeholder(v);
                                        handleFormChange(
                                            "stakeholder_pengusul",
                                            v,
                                        );
                                    }}
                                    required={true}
                                    value={form.stakeholder_pengusul}
                                    errorMessage={errors.stakeholder_pengusul}
                                />
                            </div>
                        </div>

                        {/* Umum */}
                        {selectedStakeholder === "umum" && (
                            <>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <InputFormWithSuggestion
                                            label="Nama Yayasan / Lembaga / Kelompok Penyalur"
                                            placeholder="Masukkan nama yayasan / lembaga / kelompok penyalur"
                                            apiSuggestionUrl={
                                                EndPointRouteTJSL.ProposalStakeholder
                                            }
                                            apiSuggestionReturnUrl=""
                                            required={true}
                                            value={
                                                form.nama_yayasan_lembaga_kelompok_penyalur
                                            }
                                            onChange={(v) =>
                                                handleFormChange(
                                                    "nama_yayasan_lembaga_kelompok_penyalur",
                                                    v,
                                                )
                                            }
                                            errorMessage={
                                                errors.nama_yayasan_lembaga_kelompok_penyalur
                                            }
                                            additionalParam={{
                                                jenis: form.stakeholder_pengusul,
                                            }}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic"
                                            label="Nama PIC"
                                            placeholder="Masukkan Nama PIC"
                                            type="text"
                                            onChange={(v) =>
                                                handleFormChange("nama_pic", v)
                                            }
                                            required={true}
                                            value={form.nama_pic}
                                            errorMessage={errors.nama_pic}
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nomor_kontak_pic"
                                            label="Nomor Kontak PIC"
                                            placeholder="Masukkan nomor kontak PIC"
                                            type="text"
                                            onChange={(v) =>
                                                handleFormChange(
                                                    "nomor_kontak_pic",
                                                    v,
                                                )
                                            }
                                            required={true}
                                            value={form.nomor_kontak_pic}
                                            errorMessage={
                                                errors.nomor_kontak_pic
                                            }
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* DPR */}
                        {selectedStakeholder === "dpr" && (
                            <>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <SelectForm
                                            label="Komisi"
                                            placeholderOptions="Masukkan Komisi"
                                            items={KomisiList}
                                            onChange={(v) =>
                                                handleFormChange("komisi", v)
                                            }
                                            required={true}
                                            value={form.komisi}
                                            errorMessage={errors.komisi}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_anggota_pengusul"
                                            label="Nama Anggota Pengusul"
                                            placeholder="Nama Anggota Pengusul"
                                            type="text"
                                            onChange={(v) =>
                                                handleFormChange(
                                                    "nama_anggota_pengusul",
                                                    v,
                                                )
                                            }
                                            required={true}
                                            value={form.nama_anggota_pengusul}
                                            errorMessage={
                                                errors.nama_anggota_pengusul
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <SelectForm
                                            label="Fraksi"
                                            placeholderOptions="Masukkan fraksi"
                                            items={FraksiList}
                                            onChange={(v) =>
                                                handleFormChange("fraksi", v)
                                            }
                                            required={true}
                                            value={form.fraksi}
                                            errorMessage={errors.fraksi}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputFormWithSuggestion
                                            label="Nama Lembaga Penyalur"
                                            placeholder="Masukkan nama lembaga penyalur"
                                            apiSuggestionUrl={
                                                EndPointRouteTJSL.ProposalLembagaPenyalur
                                            }
                                            apiSuggestionReturnUrl=""
                                            required={true}
                                            value={form.nama_lembaga_penyalur}
                                            onChange={(v) =>
                                                handleFormChange(
                                                    "nama_lembaga_penyalur",
                                                    v,
                                                )
                                            }
                                            errorMessage={
                                                errors.nama_lembaga_penyalur
                                            }
                                            additionalParam={{
                                                jenis: form.stakeholder_pengusul,
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic_dpr"
                                            label="Nama PIC"
                                            placeholder="Masukkan nama PIC"
                                            type="text"
                                            onChange={(v) =>
                                                handleFormChange(
                                                    "nama_pic_dpr",
                                                    v,
                                                )
                                            }
                                            required={true}
                                            value={form.nama_pic_dpr}
                                            errorMessage={errors.nama_pic_dpr}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nomor_kontak_pic_dpr"
                                            label="Nomor Kontak PIC"
                                            placeholder="Masukkan nomor kontak PIC"
                                            type="text"
                                            onChange={(v) =>
                                                handleFormChange(
                                                    "nomor_kontak_pic_dpr",
                                                    v,
                                                )
                                            }
                                            required={true}
                                            value={form.nomor_kontak_pic_dpr}
                                            errorMessage={
                                                errors.nomor_kontak_pic_dpr
                                            }
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Kementerian */}
                        {selectedStakeholder === "kementerian" && (
                            <>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <SelectForm
                                            label="Kementerian"
                                            placeholderOptions="Masukkan kementerian"
                                            items={KementerianList}
                                            onChange={(v) =>
                                                handleFormChange(
                                                    "kementerian",
                                                    v,
                                                )
                                            }
                                            required={true}
                                            value={form.kementerian}
                                            errorMessage={errors.kementerian}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic_kementerian"
                                            label="Nama PIC Kementerian"
                                            placeholder="Masukkan nama PIC kementerian"
                                            type="text"
                                            onChange={(v) =>
                                                handleFormChange(
                                                    "nama_pic_kementerian",
                                                    v,
                                                )
                                            }
                                            required={true}
                                            value={form.nama_pic_kementerian}
                                            errorMessage={
                                                errors.nama_pic_kementerian
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nomor_kontak_kementerian"
                                            label="Nomor Kontak Kementerian"
                                            placeholder="Masukkan nomor kontak kementerian"
                                            type="text"
                                            onChange={(v) =>
                                                handleFormChange(
                                                    "nomor_kontak_kementerian",
                                                    v,
                                                )
                                            }
                                            required={true}
                                            value={
                                                form.nomor_kontak_kementerian
                                            }
                                            errorMessage={
                                                errors.nomor_kontak_kementerian
                                            }
                                        />
                                    </div>
                                </div>
                            </>
                        )}
                    </CardCollapse>

                    {/* Proposal */}
                    <CardCollapse title="Proposal">
                        {/* First Section */}
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="tahun"
                                    label="Tahun Usulan Proposal"
                                    placeholder="Masukkan tahun usulan proposal"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange("tahun", v)
                                    }
                                    required={true}
                                    value={form.tahun as string}
                                    errorMessage={errors.tahun}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="nomor_proposal"
                                    label="Nomor Proposal"
                                    placeholder="Masukkan nomor proposal"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange("nomor_proposal", v)
                                    }
                                    required={true}
                                    value={form.nomor_proposal as string}
                                    errorMessage={errors.nomor_proposal}
                                    readOnly={true}
                                />
                            </div>
                        </div>

                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <InputFormWithSuggestion
                                    label="Nama Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan nama lembaga penyalur bantuan"
                                    apiSuggestionUrl={
                                        EndPointRouteTJSL.ProposalLembagaPenyalur
                                    }
                                    apiSuggestionReturnUrl=""
                                    required={true}
                                    value={form.nama_lembaga_penyalur_bantuan}
                                    onChange={(v) =>
                                        handleFormChange(
                                            "nama_lembaga_penyalur_bantuan",
                                            v,
                                        )
                                    }
                                    errorMessage={
                                        errors.nama_lembaga_penyalur_bantuan
                                    }
                                    onSuggestionSelected={() =>
                                        setIsLembagaSuggestionSelected(true)
                                    }
                                    onManualInput={() =>
                                        setIsLembagaSuggestionSelected(false)
                                    }
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="email_lembaga_penyalur_bantuan"
                                    label="Email Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan email lembaga penyalur bantuan"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "email_lembaga_penyalur_bantuan",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.email_lembaga_penyalur_bantuan}
                                    errorMessage={
                                        errors.email_lembaga_penyalur_bantuan
                                    }
                                />
                            </div>
                        </div>

                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="npwp_lembaga_penyalur_bantuan"
                                    label="NPWP Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan NPWP lembaga penyalur bantuan"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "npwp_lembaga_penyalur_bantuan",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.npwp_lembaga_penyalur_bantuan}
                                    errorMessage={
                                        errors.npwp_lembaga_penyalur_bantuan
                                    }
                                    // readOnly={isLembagaSuggestionSelected}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="nib_lembaga_penyalur_bantuan"
                                    label="NIB Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan NIB lembaga penyalur bantuan"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange(
                                            "nib_lembaga_penyalur_bantuan",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.nib_lembaga_penyalur_bantuan}
                                    errorMessage={
                                        errors.nib_lembaga_penyalur_bantuan
                                    }
                                    // readOnly={isLembagaSuggestionSelected}
                                />
                            </div>
                        </div>

                        {/* Second Section */}
                        <div className="row">
                            <div className="col-12 mb-3">
                                <LembagaPenerimaBantuanList
                                    label="Lembaga Penerima Bantuan"
                                    placeholder="Masukkan lembaga penerima bantuan"
                                    required={true}
                                    apiSuggestionUrl={
                                        EndPointRouteTJSL.ProposalLembagaPenerima
                                    }
                                    apiSuggestionReturnUrl=""
                                    value={form.lembaga_penerima_bantuan}
                                    onChange={handleLembagaPenerimaChange}
                                    errorMessage={
                                        errors.lembaga_penerima_bantuan
                                    }
                                />
                            </div>
                        </div>

                        {/* Third Section */}
                        <div className="row">
                            <div className="col-12 mb-3">
                                <InputForm
                                    name="judul_proposal"
                                    label="Judul Proposal"
                                    placeholder="Masukkan judul proposal"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange("judul_proposal", v)
                                    }
                                    required={true}
                                    value={form.judul_proposal}
                                    errorMessage={errors.judul_proposal}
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
                                        handleFormChange("tema_proposal", v)
                                    }
                                    required={true}
                                    value={form.tema_proposal}
                                    errorMessage={errors.tema_proposal}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="tanggal_proposal"
                                    label="Tanggal Proposal"
                                    placeholder="Masukkan tanggal proposal"
                                    type="date"
                                    onChange={(v) =>
                                        handleFormChange("tanggal_proposal", v)
                                    }
                                    required={true}
                                    value={form.tanggal_proposal}
                                    errorMessage={errors.tanggal_proposal}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 mb-3">
                                <TextAreaForm
                                    label="Deskripsi Singkat Proposal"
                                    placeholder="Masukkan deskripsi singkat proposal"
                                    value={form.deskripsi_proposal}
                                    onChange={(v) =>
                                        handleFormChange(
                                            "deskripsi_proposal",
                                            v,
                                        )
                                    }
                                    required={true}
                                    name="deskripsi_proposal"
                                    errorMessage={errors.deskripsi_proposal}
                                    maxLength={500} // Set maxLength to 500 characters
                                    rows={5} // Set the number of rows for the textarea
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
                                        handleFormChange("wilayah", v)
                                    }
                                    required={true}
                                    value={form.wilayah}
                                    errorMessage={errors.wilayah}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <SelectForm
                                    label="Jumlah Penerima Bantuan"
                                    placeholderOptions="Pilih Jumlah Penerima Bantuan"
                                    items={JumlahPenerimaBantuan}
                                    onChange={(v) =>
                                        handleFormChange(
                                            "jumlah_penerima_bantuan",
                                            v,
                                        )
                                    }
                                    required={true}
                                    value={form.jumlah_penerima_bantuan}
                                    errorMessage={
                                        errors.jumlah_penerima_bantuan
                                    }
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <SearchLdap
                                    name="email_pic_pt_smi"
                                    label="Email PIC PT SMI"
                                    placeholder="Masukkan email PIC PT SMI"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange("email_pic_pt_smi", v)
                                    }
                                    required={true}
                                    value={form.email_pic_pt_smi}
                                    errorMessage={errors.email_pic_pt_smi}
                                    syncApiUrl={EndPointRouteTJSL.ProposalLdap}
                                    onSyncSuccess={(data, id) => {
                                        // Try to get the name from the returned data
                                        // Adjust the property name if needed
                                        if (data && (data.nama || data.name)) {
                                            handleFormChange(
                                                "nama_pic_pt_smi",
                                                data.nama || data.name,
                                            );
                                        } else {
                                            // Data tidak di temukan, reset nama_pic_pt_smi
                                            handleFormChange(
                                                "nama_pic_pt_smi",
                                                "",
                                            );
                                        }
                                        // Set proposal_pic_id if available
                                        handleFormChange(
                                            "proposal_pic_id",
                                            id ?? null,
                                        );
                                    }}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="nama_pic_pt_smi"
                                    label="Nama PIC PT SMI"
                                    placeholder="Masukkan nama PIC PT SMI"
                                    type="text"
                                    onChange={(v) =>
                                        handleFormChange("nama_pic_pt_smi", v)
                                    }
                                    required={true}
                                    value={form.nama_pic_pt_smi}
                                    errorMessage={errors.nama_pic_pt_smi}
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <FileInputForms
                                    onChange={handleDokumenProposalChange}
                                    required={true}
                                    errorMessage={errors.dokumen_proposal}
                                    label="Upload File Proposal"
                                    placeholder={"Masukkan file proposal"}
                                    acceptTypes={"both"}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    addClassFile="fs-9"
                                    multiple={true}
                                />
                            </div>
                        </div>
                    </CardCollapse>

                    {/* Buttons */}
                    <div className="row">
                        <CancelButton addClass="mr-2 ml-3" />
                        <DraftButton
                            url={EndPointRouteTJSL.ProposalStore}
                            addClass="mr-2"
                            data={{ form: form, status: 2 }} // Status Draft
                            requiredFields={requiredFielDraft}
                            setFieldError={setFieldError}
                        />
                        <SubmitButton
                            data={{ form: form, status: 3 }} // Status Diproses
                            url={EndPointRouteTJSL.ProposalStore}
                            requiredFields={requiredFields}
                            setFieldError={setFieldError}
                        />
                    </div>
                </CardForm>
            </MainTJSL>
        </>
    );
};

export default Create;
