import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState, useEffect } from "react";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import InputFormWithSuggestion from "@/Components/TJSL/Components/Forms/InputFormWithSuggestion";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";

// Accept jenisStakeholder, partai, and stakeholder as props
const Edit = ({
    jenisStakeholder,
    partai,
    stakeholder,
}: {
    jenisStakeholder: Array<{ id: number; nama?: string }>;
    partai: Array<{ id: number; nama?: string }>;
    stakeholder?: any;
}) => {
    // Map jenisStakeholder to SelectForm items format
    const selectItems = [
        ...(jenisStakeholder || []).map((j) => ({
            value: j.id,
            label: j.nama || `Stakeholder #${j.id}`,
        })),
        { value: "lainnya", label: "Lainnya" },
    ];

    // Map partai to SelectForm items format
    const partaiItems = (partai || []).map((p) => ({
        value: p.id,
        label: p.nama || `Partai #${p.id}`,
    }));

    // State for selected stakeholder
    const [selectedStakeholder, setSelectedStakeholder] = useState<
        string | number
    >("");

    // Form state
    const [form, setForm] = useState<Record<string, any>>({});
    const [fieldErrors, setFieldErrors] = useState<
        Record<string, string | null>
    >({});

    // Populate form and selectedStakeholder from stakeholder prop
    useEffect(() => {
        if (stakeholder) {
            // Try to find the stakeholder type id
            let jenisId =
                stakeholder.jenis_stakeholder_id ||
                stakeholder.jenis_stakeholder ||
                "";
            // If stakeholder type is string, try to map to id
            if (typeof jenisId === "string") {
                const found = jenisStakeholder.find((j) => j.nama === jenisId);
                if (found) jenisId = found.id;
            }
            setSelectedStakeholder(jenisId);

            // Map stakeholder fields to form fields
            const newForm: Record<string, any> = {};
            // Map all possible fields
            if (stakeholder.nama_pengusul)
                newForm["nama_pengusul"] = stakeholder.nama_pengusul;
            if (stakeholder.komisi) newForm["komisi"] = stakeholder.komisi;
            if (stakeholder.nama_partai || stakeholder.partai_id)
                newForm["nama_partai"] =
                    stakeholder.partai_id || stakeholder.nama_partai;
            if (stakeholder.nama_narahubung)
                newForm["nama_narahubung"] = stakeholder.nama_narahubung;
            if (stakeholder.nomor_kontak_narahubung)
                newForm["nomer_kontak_narahubung"] =
                    stakeholder.nomor_kontak_narahubung;
            if (stakeholder.email_narahubung)
                newForm["email"] = stakeholder.email_narahubung;
            if (stakeholder.nama_wilayah)
                newForm["nama_wilayah"] = stakeholder.nama_wilayah;
            if (stakeholder.jabatan) newForm["jabatan"] = stakeholder.jabatan;
            if (stakeholder.nama_lembaga)
                newForm["nama_lembaga"] = stakeholder.nama_lembaga;
            if (stakeholder.nama_pemda)
                newForm["pemerintah_daerah"] = stakeholder.nama_pemda;
            if (stakeholder.nama_pengusul_kemenkeu)
                newForm["nama_pengusul_kemenkeu"] =
                    stakeholder.nama_pengusul_kemenkeu;
            if (stakeholder.nama_jabatan)
                newForm["nama_jabatan"] = stakeholder.nama_jabatan;
            setForm(newForm);
        }
    }, [stakeholder, jenisStakeholder]);

    // Helper to update form state
    const handleFieldChange = (name: string, value: any) => {
        setForm((prev) => ({ ...prev, [name]: value }));
        setFieldErrors((prev) => ({ ...prev, [name]: null }));
    };

    // Helper to render InputForm
    const renderInput = (
        name: string,
        label: string,
        placeholder: string,
        opts: Partial<React.ComponentProps<typeof InputForm>> = {},
    ) => (
        <InputForm
            type="text"
            label={label}
            placeholder={placeholder}
            name={name}
            onChange={(val) => handleFieldChange(name, val)}
            value={form[name] || ""}
            required={opts.required ?? true}
            errorMessage={fieldErrors[name] || ""}
            maxLength={opts.maxLength ?? 64}
            addClassLabel="text-primary-tjsl fs-8"
            className="fs-9"
            {...opts}
        />
    );

    // Helper to render InputFormWithSuggestion
    const renderInputWithSuggestion = (
        name: string,
        label: string,
        apiSuggestionUrl: string,
        apiSuggestionReturnUrl: string,
        placeholder: string,
    ) => (
        <InputFormWithSuggestion
            label={label}
            placeholder={placeholder}
            apiSuggestionUrl={apiSuggestionUrl}
            apiSuggestionReturnUrl={apiSuggestionReturnUrl}
            required={true}
            value={form[name] || { id: 0, value: "" }}
            onChange={(val) => handleFieldChange(name, val)}
            errorMessage={fieldErrors[name] || ""}
        />
    );

    // Helper to render SelectForm
    const renderSelect = (
        name: string,
        label: string,
        items: Array<{ value: any; label: string }>,
    ) => (
        <SelectForm
            label={label}
            items={items}
            onChange={(val: string | number) => handleFieldChange(name, val)}
            required={true}
            value={form[name] || ""}
            errorMessage={fieldErrors[name] || ""}
        />
    );

    // Section mapping: id as string -> JSX
    const sectionMap: { [key: string]: React.ReactNode } = {
        // DPR
        "1": (
            <>
                <div className="row justify-content-center">
                    <div className="col-6">
                        {renderInput(
                            "nama_pengusul",
                            "Nama Pengusul",
                            "Masukan Nama Pengusul",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput("komisi", "Komisi", "Masukan Komisi")}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderSelect(
                            "nama_partai",
                            "Nama Partai",
                            partaiItems,
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_narahubung",
                            "Nama Narahubung",
                            "Masukan Nama Narahubung",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput(
                            "nomer_kontak_narahubung",
                            "Nomer Kontak Narahubung",
                            "Masukan Nomor Kontak Narahubung",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput("email", "Email", "Masukan Email")}
                    </div>
                </div>
            </>
        ),
        // DPD
        "2": (
            <>
                <div className="row justify-content-center">
                    <div className="col-6">
                        {renderInput(
                            "nama_wilayah",
                            "Nama Wilayah",
                            "Masukan Nama Wilayah",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_pengusul",
                            "Nama Pengusul",
                            "Masukan Nama Pengusul",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderSelect(
                            "nama_partai",
                            "Nama Partai",
                            partaiItems,
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_narahubung",
                            "Nama Narahubung",
                            "Masukan Nama Narahubung",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput(
                            "nomer_kontak_narahubung",
                            "Nomer Kontak Narahubung",
                            "Masukan Nomor Kontak Narahubung",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput("email", "Email", "Masukan Email")}
                    </div>
                </div>
            </>
        ),
        // Kemenkeu
        "3": (
            <>
                <div className="row justify-content-center">
                    <div className="col-6">
                        {renderInput(
                            "nama_pengusul_kemenkeu",
                            "Nama Pengusul Kemenkeu",
                            "Masukan Nama Pengusul Kemenkeu",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_jabatan",
                            "Nama Jabatan",
                            "Masukan Nama Jabatan",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput(
                            "nama_narahubung",
                            "Nama Narahubung",
                            "Masukan Nama Narahubung",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nomer_kontak_narahubung",
                            "Nomer Kontak Narahubung",
                            "Masukan Nomor Kontak Narahubung",
                        )}
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col-6">
                        {renderInput("email", "Email", "Masukan Email")}
                    </div>
                </div>
            </>
        ),
        // Lembaga Pemerintah
        "4": (
            <>
                <div className="row justify-content-center">
                    <div className="col-6">
                        {renderInputWithSuggestion(
                            "nama_lembaga",
                            "Nama Lembaga",
                            `${EndPointRouteTJSL.StakeholderSuggestion}`,
                            "",
                            "Masukkan Lembaga",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_pengusul",
                            "Nama Pengusul",
                            "Masukan Nama Pengusul",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput(
                            "nama_narahubung",
                            "Nama Narahubung",
                            "Masukan Nama Narahubung",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nomer_kontak_narahubung",
                            "Nomer Kontak Narahubung",
                            "Masukan Nomor Kontak Narahubung",
                        )}
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col-6">
                        {renderInput("email", "Email", "Masukan Email")}
                    </div>
                </div>
            </>
        ),
        // PEMDA
        "5": (
            <>
                <div className="row justify-content-center">
                    <div className="col-6">
                        {renderInput(
                            "pemerintah_daerah",
                            "Pemerintah Daerah (Kota/Kabupaten/Provinsi)",
                            "Masukan Pemerintah Daerah",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_pengusul",
                            "Nama Pengusul",
                            "Masukan Nama Pengusul",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput("jabatan", "Jabatan", "Masukan Jabatan")}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_narahubung",
                            "Nama Narahubung",
                            "Masukan Nama Narahubung",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput(
                            "nomer_kontak_narahubung",
                            "Nomor Kontak Narahubung",
                            "Masukan Nomor Kontak Narahubung",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput("email", "Email", "Masukan Email")}
                    </div>
                </div>
            </>
        ),
        // Lembaga Pendidikan
        "6": (
            <>
                <div className="row justify-content-center">
                    <div className="col-6">
                        {renderInputWithSuggestion(
                            "nama_lembaga",
                            "Nama Lembaga",
                            `${EndPointRouteTJSL.StakeholderSuggestion}`,
                            "",
                            "Masukkan Lembaga",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_narahubung",
                            "Nama Narahubung",
                            "Masukan Nama Narahubung",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput("email", "Email", "Masukan Email")}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nomer_kontak_narahubung",
                            "Nomer Kontak Narahubung",
                            "Masukan Nomor Kontak Narahubung",
                        )}
                    </div>
                </div>
            </>
        ),
        // NGO / Yayasan
        "7": (
            <>
                <div className="row justify-content-center">
                    <div className="col-6">
                        {renderInputWithSuggestion(
                            "nama_lembaga",
                            "Nama Lembaga",
                            `${EndPointRouteTJSL.StakeholderSuggestion}`,
                            "",
                            "Masukkan Lembaga",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_narahubung",
                            "Nama Narahubung",
                            "Masukan Nama Narahubung",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput("email", "Email", "Masukan Email")}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nomer_kontak_narahubung",
                            "Nomer Kontak Narahubung",
                            "Masukan Nomor Kontak Narahubung",
                        )}
                    </div>
                </div>
            </>
        ),
        // Internal
        "8": (
            <>
                <div className="row justify-content-center">
                    <div className="col-6">
                        {renderInput(
                            "nama_pengusul",
                            "Nama Pengusul",
                            "Masukan Nama Pengusul",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput("jabatan", "Jabatan", "Masukan Jabatan")}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput(
                            "nama_narahubung",
                            "Nama Narahubung",
                            "Masukan Nama Narahubung",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nomer_kontak_narahubung",
                            "Nomor Kontak Narahubung",
                            "Masukan Nomor Kontak Narahubung",
                        )}
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col-6">
                        {renderInput("email", "Email", "Masukan Email")}
                    </div>
                </div>
            </>
        ),
        // Lainnya (default)
        lainnya: (
            <>
                <div className="row justify-content-center">
                    <div className="col-6">
                        {renderInput(
                            "nama_pengusul",
                            "Nama Pengusul",
                            "Masukan Nama Pengusul",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput(
                            "nama_narahubung",
                            "Nama Narahubung",
                            "Masukan Nama Narahubung",
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {renderInput(
                            "nomer_kontak_narahubung",
                            "Nomer Kontak Narahubung",
                            "Masukan Nomor Kontak Narahubung",
                        )}
                    </div>
                    <div className="col-6">
                        {renderInput("email", "Email", "Masukan Email")}
                    </div>
                </div>
            </>
        ),
    };

    // Determine which section to show
    const sectionToShow =
        selectedStakeholder && sectionMap[String(selectedStakeholder)]
            ? sectionMap[String(selectedStakeholder)]
            : null;

    // Determine if editing or creating
    const isEdit = !!stakeholder && !!stakeholder.id;

    // Required fields per stakeholder type
    const requiredFieldsMap: { [key: string]: string[] } = {
        "1": [
            "nama_pengusul",
            "komisi",
            "nama_partai",
            "nama_narahubung",
            "nomer_kontak_narahubung",
            "email",
        ],
        "2": [
            "nama_wilayah",
            "nama_pengusul",
            "nama_partai",
            "nama_narahubung",
            "nomer_kontak_narahubung",
            "email",
        ],
        "3": [
            "nama_pengusul_kemenkeu",
            "nama_jabatan",
            "nama_narahubung",
            "nomer_kontak_narahubung",
            "email",
        ],
        "4": [
            "nama_lembaga",
            "nama_pengusul",
            "nama_narahubung",
            "nomer_kontak_narahubung",
            "email",
        ],
        "5": [
            "pemerintah_daerah",
            "nama_pengusul",
            "jabatan",
            "nama_narahubung",
            "nomer_kontak_narahubung",
            "email",
        ],
        "6": [
            "nama_lembaga",
            "nama_narahubung",
            "email",
            "nomer_kontak_narahubung",
        ],
        "7": [
            "nama_lembaga",
            "nama_narahubung",
            "email",
            "nomer_kontak_narahubung",
        ],
        "8": [
            "nama_pengusul",
            "jabatan",
            "nama_narahubung",
            "nomer_kontak_narahubung",
            "email",
        ],
        lainnya: [
            "nama_pengusul",
            "nama_narahubung",
            "nomer_kontak_narahubung",
            "email",
        ],
    };

    // Set field error for SubmitButton
    const setFieldError = (field: string, message: string | null) => {
        setFieldErrors((prev) => ({ ...prev, [field]: message }));
    };

    return (
        <MainTJSL
            header="Edit Stakeholder"
            title="Edit Stakeholder"
            secondTitle={["Lihat Detil Stakeholder", "Edit Stakeholder"]}
            titleLinks={[
                RouteTJSL.Stakeholder,
                `${RouteTJSL.DeleteStakeholder}/${stakeholder?.id}`,
            ]}
        >
            <CardForm
                formTitle={
                    isEdit ? "Edit Stakeholder" : "Tambah Baru Stakeholder"
                }
            >
                <SelectForm
                    label="Nama Stakeholder"
                    items={selectItems}
                    onChange={(val: string | number) => {
                        setSelectedStakeholder(val);
                        setForm({}); // Reset form when changing stakeholder type
                        setFieldErrors({});
                    }}
                    required={true}
                    value={selectedStakeholder}
                    errorMessage={""}
                    disabled={true}
                />
                <div className="row justify-content-center">
                    <div
                        className="col-12 py-3 text-center"
                        style={{ overflow: "hidden", paddingLeft: "1.1em" }}
                    >
                        <svg
                            width="100%"
                            height="1"
                            viewBox="0 0 100 1"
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
                </div>
                {sectionToShow}
                <div className="row mt-4">
                    <CancelButton addClass="mr-2 ml-3" />
                    <SubmitButton
                        data={{
                            form: form,
                            jenisStakeholder: selectedStakeholder,
                            id: stakeholder?.id || null,
                        }}
                        url={`${EndPointRouteTJSL.StakeholderUpdate}`}
                        requiredFields={
                            requiredFieldsMap[String(selectedStakeholder)] || []
                        }
                        setFieldError={setFieldError}
                    />
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
