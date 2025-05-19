import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { YearList } from "@/Enums/YearList";
import MainTJSL from "@/Layouts/MainTJSL";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import TableDetailAnggaranMemoPayung from "@/Components/TJSL/Components/Table/TableDetailAnggaranMemoPayung";

interface FormState {
    id: number | string;
    tahun_memo_payung: string;
    nomor_memo: string;
    perihal_memo: string;
    tanggal_memo: string;
    dokumen_memo: File[] | null;
    anggaran_program_tjsl: string | number;
    anggaran_program_bantuan_pumk: string | number;
    anggaran_program_bantuan_smi_berbagi: string | number;
    status: string;
}

interface EditForm {
    details: {
        id: number;
        tahun: string;
        nomor_memo: string;
        perihal_memo: string;
        tanggal_memo: string;
        dokument: File[] | null;
        anggaran_program_tjsl: string | number;
        anggaran_program_bantuan_pumk: string | number;
        anggaran_program_bantuan_smi_berbagi: string | number;
        status: string;
    };
}

const Edit = ({ details }: EditForm) => {
    const currentYear = new Date().getFullYear();
    const [formState, setFormState] = useState<FormState>({
        id: details.id || "",
        tahun_memo_payung: details.tahun || "",
        nomor_memo: details.nomor_memo || "",
        perihal_memo: details.perihal_memo || "",
        tanggal_memo: details.tanggal_memo || null,
        dokumen_memo:
            JSON.parse(String(details.dokument)).length > 0
                ? details.dokument
                : null,
        anggaran_program_tjsl:
            details.anggaran_program_tjsl == 0
                ? ""
                : details.anggaran_program_tjsl,
        anggaran_program_bantuan_pumk:
            details.anggaran_program_bantuan_pumk == 0
                ? ""
                : details.anggaran_program_bantuan_pumk,
        anggaran_program_bantuan_smi_berbagi:
            details.anggaran_program_bantuan_smi_berbagi == 0
                ? ""
                : details.anggaran_program_bantuan_smi_berbagi,
        status: details.status || "",
    });

    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        tahun_memo_payung: null,
        nomor_memo: null,
        perihal_memo: null,
        tanggal_memo: null,
        dokumen_memo: null,
        anggaran_program_tjsl: null,
        anggaran_program_bantuan_pumk: null,
        anggaran_program_bantuan_smi_berbagi: null,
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
            dokumen_memo: selectedFiles,
        }));
    };

    return (
        <MainTJSL
            header="Memo Payung"
            title="Daftar Memo Payung"
            secondTitle={["Lihat Detil Memo Payung", "Edit Memo Payung"]}
            titleLinks={[
                RouteTJSL.MemoPayung,
                `${RouteTJSL.DetailMemoPayung}/${details.id}`,
            ]}
        >
            <CardForm formTitle="Edit Memo Payung">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Tahun Memo Payung"
                            placeholder={"Masukan Tahun Memo Payung"}
                            name="tahun_memo_payung"
                            onChange={handleChange("tahun_memo_payung")}
                            value={formState.tahun_memo_payung || currentYear}
                            required={true}
                            errorMessage={errors.tahun_memo_payung}
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Memo"
                            placeholder={"Masukan nomor memo"}
                            name="nomor_memo"
                            onChange={handleChange("nomor_memo")}
                            value={formState.nomor_memo}
                            required={true}
                            errorMessage={errors.nomor_memo}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <TextAreaForm
                            label="Perihal Memo"
                            placeholder="Masukkan Perihal Memo"
                            name="perihal_memo"
                            onChange={handleChange("perihal_memo")}
                            value={formState.perihal_memo}
                            required={true}
                            errorMessage={errors.perihal_memo}
                            addClassLabel="text-primary-tjsl fs-8"
                            addClass="fs-9 mb-3"
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Memo"
                            placeholder="Pilih tanggal memo"
                            name="tanggal_memo"
                            onChange={handleChange("tanggal_memo")}
                            value={formState.tanggal_memo}
                            required={true}
                            errorMessage={errors.tanggal_memo}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            min={`${currentYear}-01-01`}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Dokumen Memo"
                            placeholder={"Masukkan dokumen memo"}
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            required={true}
                            errorMessage={errors.dokumen_memo}
                            value={details.dokument}
                            addClassLabel="text-primary-tjsl fs-8"
                            addClassFile="fs-9"
                            multiple={false}
                        />
                    </div>
                </div>
                <div
                    className="col-12 px-0 py-3 text-center"
                    style={{ overflow: "hidden" }}
                >
                    <svg
                        width="100%"
                        height="1" // Adjust height if needed
                        viewBox="0 0 100 1" // Enhanced viewBox
                        preserveAspectRatio="none" // Ensures the line stretches to fit the container
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <line
                            y1="0.5"
                            x2="100"
                            y2="0.5"
                            stroke="#C6C6C9"
                            stroke-dasharray="1 1"
                        />
                    </svg>
                </div>
                <CardNoHeader
                    addClassCard="shadow"
                    addStyle={{ backgroundColor: "#F9FBFE" }}
                >
                    <TableDetailAnggaranMemoPayung
                        formState={formState}
                        setFormState={setFormState}
                        errors={errors}
                        addStyle={{
                            tableLayout: "fixed",
                        }}
                    ></TableDetailAnggaranMemoPayung>
                </CardNoHeader>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            {details.status === "Draft" && (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        status: "Draft",
                                        id: details.id,
                                    }}
                                    url={EndPointRouteTJSL.MemoPayungUpdate}
                                    addClass="ml-2 fs-8"
                                    setFieldError={setFieldError}
                                    requiredFields={[
                                        "tahun_memo_payung",
                                        "nomor_memo",
                                    ]}
                                />
                            )}

                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "Selesai",
                                    id: details.id,
                                }}
                                url={EndPointRouteTJSL.MemoPayungUpdate}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "tahun_memo_payung",
                                    "nomor_memo",
                                    "perihal_memo",
                                    "tanggal_memo",
                                    "dokumen_memo",
                                    "anggaran_program_tjsl",
                                    "anggaran_program_bantuan_pumk",
                                    "anggaran_program_bantuan_smi_berbagi",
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
