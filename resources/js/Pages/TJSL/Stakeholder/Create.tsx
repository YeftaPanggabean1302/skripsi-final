import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import InputFormWithSuggestion from "@/Components/TJSL/Components/Forms/InputFormWithSuggestion";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";

// Accept jenisStakeholder as a prop
const Create = ({
    jenisStakeholder,
    partai,
    stakeholder, // <-- add this prop for Edit page
}: {
    jenisStakeholder: Array<{ id: number; nama?: string }>;
    partai: Array<{ id: number; nama?: string }>;
    stakeholder?: any; // <-- add this for Edit
}) => {
    // Map jenisStakeholder to SelectForm items format
    const selectItems = [
        ...(jenisStakeholder || []).map((j) => ({
            value: j.id,
            label: j.nama || `Stakeholder #${j.id}`,
        })),
    ];

    // Map partai to SelectForm items format
    const partaiItems = (partai || []).map((p) => ({
        value: p.id,
        label: p.nama || `Partai #${p.id}`,
    }));

    // State for selected stakeholder
    const [selectedStakeholder, setSelectedStakeholder] = useState<
        string | number
    >(stakeholder?.jenis_stakeholder_id ?? "");

    // Form state
    const [form, setForm] = useState<Record<string, any>>(() => {
        if (!stakeholder) return {};
        // For types 4, 6, 7, ensure nama_lembaga is pre-populated as {id, value}
        const initial = { ...stakeholder };
        if ([4, 6, 7].includes(Number(stakeholder.jenis_stakeholder_id))) {
            initial.nama_lembaga =
                stakeholder.nama_lembaga &&
                    typeof stakeholder.nama_lembaga === "object"
                    ? stakeholder.nama_lembaga
                    : { id: 0, value: stakeholder.nama_lembaga || "" };
        }
        return initial;
    });
    const [fieldErrors, setFieldErrors] = useState<
        Record<string, string | null>
    >({});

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
                            "nomor_kontak_narahubung",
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
                            "nomor_kontak_narahubung",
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
                            "nomor_kontak_narahubung",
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
                            "nomor_kontak_narahubung",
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
                            "nomor_kontak_narahubung",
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
                        {renderInput(
                            "nomor_kontak_narahubung",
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
                        {renderInput(
                            "nomor_kontak_narahubung",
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
                            "nomor_kontak_narahubung",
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
                            "nomor_kontak_narahubung",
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
    };

    // Determine which section to show
    const sectionToShow = selectedStakeholder
        ? sectionMap[String(selectedStakeholder)] || sectionMap.lainnya
        : null;

    // Required fields per stakeholder type
    const requiredFieldsMap: { [key: string]: string[] } = {
        "1": [
            "nama_pengusul",
            "komisi",
            "nama_partai",
            "nama_narahubung",
            "nomor_kontak_narahubung",
            "email",
        ],
        "2": [
            "nama_wilayah",
            "nama_pengusul",
            "nama_partai",
            "nama_narahubung",
            "nomor_kontak_narahubung",
            "email",
        ],
        "3": [
            "nama_pengusul_kemenkeu",
            "nama_jabatan",
            "nama_narahubung",
            "nomor_kontak_narahubung",
            "email",
        ],
        "4": [
            "nama_lembaga",
            "nama_pengusul",
            "nama_narahubung",
            "nomor_kontak_narahubung",
            "email",
        ],
        "5": [
            "pemerintah_daerah",
            "nama_pengusul",
            "jabatan",
            "nama_narahubung",
            "nomor_kontak_narahubung",
            "email",
        ],
        "6": [
            "nama_lembaga",
            "nama_narahubung",
            "email",
            "nomor_kontak_narahubung",
        ],
        "7": [
            "nama_lembaga",
            "nama_narahubung",
            "email",
            "nomor_kontak_narahubung",
        ],
        "8": [
            "nama_pengusul",
            "jabatan",
            "nama_narahubung",
            "nomor_kontak_narahubung",
            "email",
        ],
        lainnya: [
            "nama_pengusul",
            "nama_narahubung",
            "nomor_kontak_narahubung",
            "email",
        ],
    };

    // Set field error for SubmitButton
    const setFieldError = (field: string, message: string | null) => {
        setFieldErrors((prev) => ({ ...prev, [field]: message }));
    };

    // Compute required fields for submit:
    // - if a stakeholder type is selected, use its required fields
    // - if that type has no entry, fall back to 'lainnya'
    // - if none selected, use an empty array
    const requiredForSubmit: string[] = selectedStakeholder
        ? (requiredFieldsMap[String(selectedStakeholder)] ||
            requiredFieldsMap.lainnya)
        : [];

    return (
        <MainTJSL
            header="Stakeholder"
            title="Daftar Stakeholder"
            secondTitle="Tambah Baru Stakeholder"
            titleLinks={[RouteTJSL.Stakeholder]}
        >
            <CardForm formTitle="Tambah Baru Stakeholder">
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
                        }}
                        url={EndPointRouteTJSL.StakeholderStore}
                        requiredFields={requiredForSubmit}
                        setFieldError={setFieldError}
                        disabled={!selectedStakeholder}
                    />
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Create;
