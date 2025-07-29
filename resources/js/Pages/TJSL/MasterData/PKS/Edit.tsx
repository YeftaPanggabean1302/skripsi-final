import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";
import { usePage } from "@inertiajs/inertia-react";

interface IPksDetails {
    id: number;
    tahun_penerima_bantuan?: string;
    nomor_proposal?: string;
    lembaga_penerima_bantuan?: string;
    nama_file_assesment?: string;
    sektor_tjsl?: string;
    program_kegiatan?: string;
    nominal_bantuan?: string;
    nomor_pks?: string;
    nama_pks?: string;
    tanggal_pks?: string;
    nomor_pihak_kedua?: string;
    pic_pt_smi?: string;
    upload_file_legal_review?: string[];
    upload_file_pks?: string[];
}

interface IPageProps {
    details: IPksDetails;
}

interface IFormState {
    nomor_pks?: string;
    nama_pks?: string;
    tanggal_pks?: string;
    nomor_pihak_kedua?: string;
    upload_file_legal_review?: File[] | null;
    upload_file_pks?: File[] | null;
}

const Edit = () => {
    const { details } = (usePage().props as unknown as IPageProps);

    const [formState, setFormState] = useState<IFormState>({
        nomor_pks: details.nomor_pks || "",
        nama_pks: details.nama_pks || "",
        tanggal_pks: details.tanggal_pks || "",
        nomor_pihak_kedua: details.nomor_pihak_kedua || "",
        upload_file_legal_review: null,
        upload_file_pks: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({});

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof IFormState) => (value: string | File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleTextChange = (key: keyof IFormState) => (value: string | number) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value as string,
        }));
    };

    // Determine required fields for submit
    const requiredFields = [
        "nomor_pks",
        "nama_pks",
        "tanggal_pks",
        "nomor_pihak_kedua",
        // Only require upload_file_legal_review if no file exists
        ...(details.upload_file_legal_review && details.upload_file_legal_review.length > 0 ? [] : ["upload_file_legal_review"]),
        ...(details.upload_file_pks && details.upload_file_pks.length > 0 ? [] : ["upload_file_pks"]),
    ];

    return (
        <MainTJSL
            header="Perjanjian Kerja Sama"
            title="Daftar Perjanjian Kerja Sama"
            secondTitle={["Lihat Detil Perjanjian Kerja Sama", "Edit Perjanjian Kerja Sama"]}
            titleLinks={[
                RouteTJSL.Pks,
                `${RouteTJSL.DetailPks}/${details.id}`,
            ]}
        >
            <CardForm formTitle="Edit Perjanjian Kerja Sama">
                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Tahun Penerimaan Bantuan"
                            name="tahun_penerima_bantuan"
                            value={details.tahun_penerima_bantuan || ""}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Proposal"
                            name="nomor_proposal"
                            value={details.nomor_proposal}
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
                            label="Lembaga Penerima Bantuan"
                            name="lembaga_penerima_bantuan"
                            value={details.lembaga_penerima_bantuan || ""}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama File Assessment"
                            name="nama_file_assesment"
                            value={details.nama_file_assesment}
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
                            label="Sektor TJSL"
                            name="sektor_tjsl"
                            value={details.sektor_tjsl || ""}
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
                            value={details.program_kegiatan}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <InputDecimalNumber
                            type="text"
                            label="Nominal Bantuan"
                            name="nominal_bantuan"
                            value={details.nominal_bantuan || ""}
                            readOnly={true}
                            errorMessage={null}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            withBadge={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor PKS"
                            name="nomor_pks"
                            placeholder="Masukan nomor PKS"
                            value={formState.nomor_pks}
                            onChange={handleTextChange("nomor_pks")}
                            errorMessage={errors.nomor_pks}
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
                            label="Nama PKS"
                            name="nama_pks"
                            placeholder="Masukan nama PKS"
                            value={formState.nama_pks}
                            onChange={handleTextChange("nama_pks")}
                            errorMessage={errors.nama_pks}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            required={true}
                            maxLength={300}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal PKS"
                            name="tanggal_pks"
                            placeholder="Pilih tanggal PKS"
                            value={formState.tanggal_pks}
                            onChange={handleTextChange("tanggal_pks")}
                            errorMessage={errors.tanggal_pks}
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
                            label="Nomor Pihak Kedua"
                            name="nomor_pihak_kedua"
                            placeholder="Masukan nomor pihak kedua"
                            value={formState.nomor_pihak_kedua}
                            onChange={handleTextChange("nomor_pihak_kedua")}
                            errorMessage={errors.nomor_pihak_kedua}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            required={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="PIC PT SMI"
                            name="pic_pt_smi"
                            value={details.pic_pt_smi || ""}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Legal Review"
                            placeholder="Masukan file"
                            onChange={handleChange("upload_file_legal_review")}
                            required={!(details.upload_file_legal_review && details.upload_file_legal_review.length > 0)}
                            acceptTypes="pdf"
                            errorMessage={errors.upload_file_legal_review}
                            multiple={false}
                            addClassLabel="text-primary-tjsl fs-8"
                            maxSize={10}
                            value={details.upload_file_legal_review || []}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File PKS"
                            placeholder="Masukan file"
                            onChange={handleChange("upload_file_pks")}
                            required={true}
                            acceptTypes="pdf"
                            errorMessage={errors.upload_file_pks}
                            multiple={false}
                            addClassLabel="text-primary-tjsl fs-8"
                            maxSize={10}
                            value={details.upload_file_pks || []}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-2">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <DraftButton
                                data={{
                                    form: formState,
                                    status: "Draft",
                                    id: details.id
                                }}
                                url={`${EndPointRouteTJSL.PksUpdate}`}
                                addClass="ml-2 text-[#00558D]"
                                requiredFields={[]}
                                setFieldError={setFieldError}
                                disabled={false}
                            />
                            <SubmitButton
                                data={{ form: formState, status: 'Selesai', id: details.id }}
                                url={`${EndPointRouteTJSL.PksUpdate}`}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={requiredFields}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
