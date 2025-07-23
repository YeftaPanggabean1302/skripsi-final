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
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";

interface IBastDetails {
    id: number;
    proposal_id: number;
    no_proposal: string;
    tahun_penyaluran?: string;
    tanggal_bast?: string;
    nama_lembaga_penerima_bantuan?: string;
    alamat_lembaga_penerima_bantuan?: string;
    nama_file_assessment?: string;
    nilai_pencairan?: string;
    tanggal_assessment?: string;
    sektor_tjsl?: string;
    program_kegiatan?: string;
    pic_pt_smi?: string;
    dokument?: string[];
    wording?: string;
    status?: string;
    [key: string]: string | number | string[] | undefined;
}

interface IPageProps {
    details: IBastDetails;
}

interface IFormState {
    proposal_id: number;
    no_proposal: string;
    tahun_penyaluran?: string;
    tanggal_bast?: string;
    images?: File[] | null;
}

const Edit = () => {
    const { details } = (usePage().props as unknown as IPageProps);

    const [formState, setFormState] = useState<IFormState>({
        proposal_id: details.proposal_id || 0,
        no_proposal: details.no_proposal || "",
        tahun_penyaluran: details.tahun_penyaluran || "",
        tanggal_bast: details.tanggal_bast || "",
        images: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({});

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = <K extends keyof IFormState>(key: K) => (value: IFormState[K]) => {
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

    return (
        <MainTJSL
            header="BAST"
            title="Daftar BAST"
            secondTitle={["Lihat Detil BAST", "Edit BAST"]}
            titleLinks={[
                RouteTJSL.Bast,
                `${RouteTJSL.DetailBast}/${details.id}`,
            ]}
        >
            <CardForm formTitle="Edit BAST">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Tahun Penyaluran"
                            name="tahun_penyaluran"
                            value={details.tahun_penyaluran || ""}
                            errorMessage={errors.tahun_penyaluran}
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
                            value={details.no_proposal || ""}
                            errorMessage={errors.no_proposal}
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
                            value={details.nama_file_assessment || ""}
                            errorMessage={errors.nama_file_assessment}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputDecimalNumber
                            type="text"
                            label="Nilai Pencairan"
                            name="nilai_pencairan"
                            value={details.nilai_pencairan || ""}
                            readOnly={true}
                            errorMessage={null}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            withBadge={true}
                            wording={details.wording ?? ""}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-2">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penerima Bantuan"
                            name="nama_lembaga_penerima_bantuan"
                            value={details.nama_lembaga_penerima_bantuan || ""}
                            errorMessage={errors.nama_lembaga_penerima_bantuan}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Sektor TJSL"
                            name="sektor_tjsl"
                            value={details.sektor_tjsl || ""}
                            errorMessage={errors.sektor_tjsl}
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
                            value={details.pic_pt_smi || ""}
                            errorMessage={errors.pic_pt_smi}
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
                            value={details.program_kegiatan || ""}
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
                            type="date"
                            label="Tanggal BAST"
                            name="tanggal_bast"
                            placeholder="Pilih tanggal BAST"
                            value={formState.tanggal_bast}
                            onChange={handleChange("tanggal_bast") as (value: string | number) => void}
                            errorMessage={errors.tanggal_bast}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            required={true}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload Dokumen BAST"
                            placeholder={"Masukan file BAST"}
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            required={true}
                            errorMessage={errors.images}
                            value={details.dokument || []}
                            addClassLabel="text-primary-tjsl fs-8 mt-2"
                            addClassFile="fs-9"
                            multiple={false}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <DraftButton
                                data={{
                                    form: formState,
                                    status: "Draft",
                                    id: details.id
                                }}
                                url={`${EndPointRouteTJSL.BastUpdate}`}
                                addClass="ml-2 text-[#00558D]"
                                requiredFields={["no_proposal"]}
                                setFieldError={setFieldError}
                                disabled={false}
                            />
                            <SubmitButton
                                data={{ form: formState, status: 'Selesai', id: details.id }}
                                url={`${EndPointRouteTJSL.BastUpdate}`}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "proposal_id",
                                    "no_proposal",
                                    "tahun_penyaluran",
                                    "tanggal_bast",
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
