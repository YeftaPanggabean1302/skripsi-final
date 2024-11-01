import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import SelectBox from "@/Components/PUMK/Components/Inputs/SelectBox";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useState } from "react";

interface FormState {
    file_assessment: string;
    nama_file: string;
    tahun_penyaluran: string;
    pihak_pertama:string;
    pihak_kedua:string;
    jumlah_anggaran_pumk: number;
    upload_file: File[] | null;
}

const tahunPenyaluran = [
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
];

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        file_assessment: "",
        nama_file: "",
        tahun_penyaluran: "",
        pihak_pertama:"",
        pihak_kedua:"" , 
        jumlah_anggaran_pumk:0,
        upload_file: null,
    });

    const handleChange = (key: keyof FormState) => (value: string | number) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file: selectedFiles, // Update the upload_files in the state
        }));
    };

    return (
        <MainPUMK
            title="Tambah BAST"
            secondTitle="Tambah Baru BAST"
        >
            <CardForm formTitle="Tambah BAST">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <SelectForm
                            label="File Assessment"
                            items={tahunPenyaluran}
                            onChange={handleChange("tahun_penyaluran")}
                            required={true}
                        />
                    </div>
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama File"
                            placeholder="Masukkan nama file"
                            name="nama_file"
                            onChange={handleChange("nama_file")}
                            value={formState.nama_file}
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                    <SelectForm
                            label="Tahun Penyaluran"
                            items={tahunPenyaluran}
                            onChange={handleChange("tahun_penyaluran")}
                            required={true}
                        />                        
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Pihak Pertama"
                            placeholder="Masukkan pihak pertama"
                            name="pihak_pertama"
                            onChange={handleChange("pihak_pertama")}
                            value={formState.pihak_pertama}
                            required={true}
                        />                       
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Pihak Kedua"
                            placeholder="Masukkan pihak kedua"
                            name="pihak_kedua"
                            onChange={handleChange("pihak_kedua")}
                            value={formState.pihak_kedua}
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Jumlah Anggaran PUMK"
                            placeholder="Masukkan jumlah anggaran PUMK"
                            name="jumlah_anggaran_pumk"
                            value={formState.jumlah_anggaran_pumk}
                            required={true}
                            
                        />
                    </div>
                    <div className="col-4">
                        <FileInputForms
                            label="Upload File BAST Penyaluran"
                            placeholder={"Masukkan file BAST"}
                            onChange={handleFileChange}
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton 
                               data={{ form: formState, status: "draft" }}
                               url={EndPointRoutePumk.BASTCreate}
                               addClass="ml-2" 
                            />
                            <SubmitButton
                                data={{ form: formState }}
                                url={EndPointRoutePumk.BASTCreate}
                                addClass="ml-2"
                                // requiredFields={["tahun_penyaluran"]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
