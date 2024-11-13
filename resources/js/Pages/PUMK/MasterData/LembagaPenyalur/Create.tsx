import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/DraftButton";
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
            title="Tambah Lembaga Penyalur"
            secondTitle="Tambah Baru Lembaga Penyalur"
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
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama PIC"
                            placeholder="Masukan nama pic"
                            name="nama_pic"
                            onChange={handleChange("nama_pic")}
                            value={formState.nama_pic}
                            errorMessage={errors.nama_pic}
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
                <div className="row justify-content-center">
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
                        />
                    </div>
                </div>
                <div className="row">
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
                        />
                    </div>
                    <div className="col-3">
                        <InputForm
                            type="text"
                            label="NPWP"
                            placeholder="Masukan NPWP"
                            name="npwp"
                            onChange={handleChange("npwp")}
                            value={formState.npwp}
                            errorMessage={errors.npwp}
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
                            required
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <TextAreaForm
                            label="Perihal"
                            placeholder="Masukkan Perihal"
                            name="perihal"
                            onChange={handleChange("perihal")}
                            value={formState.perihal}
                        />
                    </div>
                </div>
                <hr />
                <Table onDataChange={handleTableData} />
                <div className="row mt-4 justify-content-end">
                    <div className="col-3 text-right">
                        <div className="form-group">
                            <CancelButton />
                            {/* <DraftButton
                                data={{
                                    form: formState,
                                    detail: tableDetail,
                                    status: "draft",
                                }}
                                url={EndPointRoutePumk.LembagaPenyalurCreate}
                                addClass="ml-2"
                                requiredFields={[
                                    "nama_lembaga_penyalur",
                                    "alamat_lembaga_penyalur",
                                    "nama_pic",
                                ]}
                            /> */}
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
