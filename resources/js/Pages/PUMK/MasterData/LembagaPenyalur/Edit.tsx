import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
import Table from "@/Components/PUMK/Components/Table/LembagaPenyalur/Table";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { usePage } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";

interface FormState {
    id: string | number;
    nama_lembaga_penyalur: string;
    alamat_lembaga_penyalur: string;
    nama_pic: string;
    nomor_kontak_pic: string;
    nomor_rekening_lembaga: string;
    nama_akun_rekening: string;
    nama_bank: string;
    perihal: string;
    npwp: string;
    nib: string;
    nama_direktur: string;
}

interface FormsDetails {
    id: number;
    nama_lembaga_penyalur: string;
    alamat_lembaga_penyalur: string;
    nama_pic: string;
    nomor_telepone: string;
    nomor_rekening_bank: string;
    nama_akun_rekening: string;
    nama_bank: string;
    prihal: string;
    nib: string;
    npwp: string;
    nama_direktur: string;
}

const Edit = () => {
    const [formState, setFormState] = useState<FormState>({
        id: "",
        nama_lembaga_penyalur: "",
        alamat_lembaga_penyalur: "",
        nama_pic: "",
        nomor_kontak_pic: "",
        nomor_rekening_lembaga: "",
        nama_akun_rekening: "",
        nama_bank: "",
        perihal: "",
        npwp: "",
        nib: "",
        nama_direktur: "",
    });
    const [tableDetail, settableDetail] = useState([]);

    const handleChange = (key: keyof FormState) => (value: string | number) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleTableData = (data: any[]) => {
        settableDetail(data);
    };

    const forms = usePage().props.forms as FormsDetails;
    const table = usePage().props.table;

    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            id: forms.id || "",
            nama_lembaga_penyalur: forms.nama_lembaga_penyalur || "",
            alamat_lembaga_penyalur: forms.alamat_lembaga_penyalur || "",
            nama_pic: forms.nama_pic || "",
            nomor_kontak_pic: forms.nomor_telepone || "",
            nomor_rekening_lembaga: forms.nomor_rekening_bank,
            nama_akun_rekening: forms.nama_akun_rekening,
            nama_bank: forms.nama_bank,
            perihal: forms.prihal,
            nib: forms.nib,
            npwp: forms.npwp,
            nama_direktur: forms.nama_direktur,
        }));
    }, [forms]);

    return (
        <MainPUMK
            header="Lembaga Penyalur"
            title="Data Lembaga Penyalur"
            secondTitle={[
                "Lihat Detil Lembaga Penyalur",
                "Edit Lembaga Penyalur",
            ]}
            titleLinks={[
                `${RoutePUMK.ListLembagaPenyalurMasterData}`,
                `${RoutePUMK.DetailLembagaPenyalurMasterData}/${formState.id}`,
            ]}
        >
            <CardForm formTitle="Edit Lembaga Penyalur">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur"
                            placeholder="Masukan lembaga penyalur"
                            name="nama_lembaga_penyalur"
                            onChange={handleChange("nama_lembaga_penyalur")}
                            value={formState.nama_lembaga_penyalur}
                            required
                            maxLength={40}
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
                            readOnly={true}
                            minLength={15}
                            maxLength={16}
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
                            readOnly={true}
                            minLength={12}
                            maxLength={13}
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
                            maxLength={150}
                            required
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
                            required
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <TextAreaForm
                            label="Deskripsi"
                            placeholder="Masukkan Deskripsi"
                            name="perihal"
                            onChange={handleChange("perihal")}
                            value={formState.perihal ?? ""}
                            maxLength={500}
                        />
                    </div>
                </div>
                <hr />
                <Table onDataChange={handleTableData} data={table} />
                <div className="row mt-4 justify-content-start">
                    <div className="col-4 text-left">
                        <div className="form-group">
                            <CancelButton />
                            <SubmitButton
                                data={{
                                    form: formState,
                                    detail: tableDetail,
                                    id: forms.id,
                                    status: "selesai",
                                }}
                                url={EndPointRoutePumk.LembagaPenyalurEdit}
                                addClass="ml-2"
                                redirectUrl={RoutePUMK.LembagaPenyalur}
                                mode={"edit"}
                                requiredFields={[
                                    "nama_lembaga_penyalur",
                                    "alamat_lembaga_penyalur",
                                    "nama_pic",
                                    "nomor_kontak_pic",
                                    "nomor_rekening_lembaga",
                                    "nama_akun_rekening",
                                    "nama_bank",
                                    "nib",
                                    "npwp",
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Edit;
