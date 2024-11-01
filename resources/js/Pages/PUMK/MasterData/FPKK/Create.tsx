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
    nomor_fpkk: string;
    tanggal_fpkk:string;
    nama_kegiatan:string;
    estimasi_biaya: number;
    waktu_pelaksanaan:string;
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
        nomor_fpkk: "",
        tanggal_fpkk: "",
        nama_kegiatan: "Penyaluran Bantuan",
        estimasi_biaya: 0,
        waktu_pelaksanaan: "",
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
            title="Tambah FPKK"
            secondTitle="Tambah Baru FPKK"
        >
            <CardForm formTitle="Tambah FPKK">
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
                    <div className="col-4">
                    <SelectForm
                            label="Tahun Penyaluran"
                            items={tahunPenyaluran}
                            onChange={handleChange("tahun_penyaluran")}
                            required={true}
                        />                        
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nomor FPKK"
                            placeholder="Masukkan nomor FPKK"
                            name="nomor_fpkk"
                            onChange={handleChange("nomor_fpkk")}
                            value={formState.nomor_fpkk}
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nama Kegiatan"
                            placeholder="Masukkan nama kegiatan"
                            name="nama_kegiatan"
                            onChange={handleChange("nama_kegiatan")}
                            value={formState.nama_kegiatan}
                            required={true}
                        />                       
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Tanggal FPKK"
                            placeholder="Masukkan tanggal FPKK"
                            name="tanggal_fpkk"
                            onChange={handleChange("tanggal_fpkk")}
                            value={formState.tanggal_fpkk}
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama Kegiatan"
                            placeholder="Masukkan nama kegiatan"
                            name="nama_kegiatan"
                            onChange={handleChange("nama_kegiatan")}
                            value={formState.nama_kegiatan}
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Estimasi Biaya"
                            placeholder="Masukkan estimasi biaya"
                            name="estimasi_biaya"
                            value={formState.estimasi_biaya}
                            required={true}
                            
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="number"
                            label="Waktu Pelaksanaan"
                            placeholder="Masukkan waktu pelaksanaan"
                            name="waktu_pelaksanaan"
                            onChange={handleChange("waktu_pelaksanaan")}
                            value={formState.waktu_pelaksanaan}
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <FileInputForms
                            label="Upload File Memo Penyaluran"
                            placeholder={"Masukkan file memo penyaluran"}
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
                               url={EndPointRoutePumk.FPKKCreate}
                               addClass="ml-2" 
                            />
                            <SubmitButton
                                data={{ form: formState }}
                                url={EndPointRoutePumk.FPKKCreate}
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
