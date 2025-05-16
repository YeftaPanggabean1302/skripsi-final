import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
import Table from "@/Components/PUMK/Components/Table/LembagaPenyalur/Table";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useState } from "react";

interface FormState {
    nama_lembaga_penyalur: string;
    alamat_lembaga_penyalur: string;
    nama_pic: string;
    nomor_kontak_pic: string;
    nomor_rekening_lembaga: string;
    nama_akun_rekening: string;
    nama_bank: string;
    npwp: string;
    nib: string;
    perihal: string;
    nama_direktur: string;
}

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        nama_lembaga_penyalur: "",
        alamat_lembaga_penyalur: "",
        nama_pic: "",
        nomor_kontak_pic: "",
        nomor_rekening_lembaga: "",
        nama_akun_rekening: "",
        nama_bank: "",
        npwp: "",
        nib: "",
        perihal: "",
        nama_direktur: "",
    });
    const [tableDetail, settableDetail] = useState([]);

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_lembaga_penyalur: null,
        alamat_lembaga_penyalur: null,
        nama_pic: null,
        nomor_kontak_pic: null,
        nomor_rekening_lembaga: null,
        nama_akun_rekening: null,
        nama_bank: null,
        npwp: null,
        nib: null,
        perihal: null,
        nama_direktur: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof FormState) => (value: string | number) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleTableData = (data: any[]) => {
        settableDetail(data);
    };

    return (
        <MainPUMK
            header="Lembaga Penyalur"
            title="Data Lembaga Penyalur"
            secondTitle="Tambah Baru Lembaga Penyalur"
            titleLinks={[RoutePUMK.ListLembagaPenyalurMasterData]}
        >
            <CardForm formTitle="Tambah Lembaga Penyalur">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur"
                            placeholder="Masukan lembaga penyalur"
                            name="nama_lembaga_penyalur"
                            onChange={handleChange("nama_lembaga_penyalur")}
                            value={formState.nama_lembaga_penyalur}
                            errorMessage={errors.nama_lembaga_penyalur}
                            required
                            maxLength={150}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Alamat Lembaga Penyalur"
                            placeholder="Masukan alamat lembaga penyalur"
                            name="alamat_lembaga_penyalur"
                            onChange={handleChange("alamat_lembaga_penyalur")}
                            value={formState.alamat_lembaga_penyalur}
                            errorMessage={errors.alamat_lembaga_penyalur}
                            required
                            maxLength={250}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-3">
                        <InputForm
                            type="text"
                            label="NPWP"
                            placeholder="Masukan NPWP"
                            name="npwp"
                            onChange={handleChange("npwp")}
                            value={formState.npwp}
                            errorMessage={errors.npwp}
                            minLength={15}
                            maxLength={16}
                            required
                        />
                    </div>
                    <div className="col-3">
                        <InputForm
                            type="text"
                            label="NIB"
                            placeholder="Masukan NIB"
                            name="nib"
                            onChange={handleChange("nib")}
                            value={formState.nib}
                            errorMessage={errors.nib}
                            minLength={12}
                            maxLength={13}
                            required
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor kontak PIC"
                            placeholder="Masukan nomor kontak PIC"
                            name="nomor_kontak_pic"
                            onChange={handleChange("nomor_kontak_pic")}
                            value={formState.nomor_kontak_pic}
                            errorMessage={errors.nomor_kontak_pic}
                            required
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Rekening Lembaga"
                            placeholder="Masukan Nomor Rekening Lembaga"
                            name="nomor_rekening_lembaga"
                            onChange={handleChange("nomor_rekening_lembaga")}
                            value={formState.nomor_rekening_lembaga}
                            errorMessage={errors.nomor_rekening_lembaga}
                            required
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama akun rekening"
                            placeholder="Masukan nama akun rekening"
                            name="nama_akun_rekening"
                            onChange={handleChange("nama_akun_rekening")}
                            value={formState.nama_akun_rekening}
                            errorMessage={errors.nama_akun_rekening}
                            required
                            maxLength={150}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-3">
                        <InputForm
                            type="text"
                            label="Nama Direktur Utama"
                            placeholder="Masukan nama direktur utama"
                            name="nama_direktur"
                            onChange={handleChange("nama_direktur")}
                            value={formState.nama_direktur}
                            errorMessage={errors.nama_direktur}
                            maxLength={150}
                            required
                        />
                    </div>
                    <div className="col-3">
                        <InputForm
                            type="text"
                            label="Nama PIC"
                            placeholder="Masukan nama pic"
                            name="nama_pic"
                            onChange={handleChange("nama_pic")}
                            value={formState.nama_pic}
                            errorMessage={errors.nama_pic}
                            required
                            maxLength={150}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Bank"
                            placeholder="Masukan nama bank"
                            name="nama_bank"
                            onChange={handleChange("nama_bank")}
                            value={formState.nama_bank}
                            errorMessage={errors.nama_bank}
                            required
                            maxLength={50}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <TextAreaForm
                            label="Deskripsi"
                            placeholder="Masukkan Deskripsi"
                            name="deskripsi"
                            onChange={handleChange("perihal")}
                            value={formState.perihal}
                            maxLength={500}
                        />
                    </div>
                </div>
                <hr />
                <Table onDataChange={handleTableData} />
                <div className="row mt-4 justify-content-start">
                    <div className="col-3 text-left">
                        <div className="form-group">
                            <CancelButton />
                            <SubmitButton
                                data={{
                                    form: formState,
                                    detail: tableDetail,
                                    status: "selesai",
                                }}
                                url={EndPointRoutePumk.LembagaPenyalurCreate}
                                addClass="ml-2"
                                redirectUrl={RoutePUMK.LembagaPenyalur}
                                setFieldError={setFieldError}
                                mode={"create"}
                                requiredFields={[
                                    "nama_lembaga_penyalur",
                                    "alamat_lembaga_penyalur",
                                    "nama_pic",
                                    "nomor_kontak_pic",
                                    "nomor_rekening_lembaga",
                                    "nama_akun_rekening",
                                    "nama_bank",
                                    "npwp",
                                    "nib",
                                    "nama_direktur",
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
