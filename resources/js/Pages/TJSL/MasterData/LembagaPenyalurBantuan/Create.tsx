import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import CardCollapse from "@/Components/TJSL/Components/Cards/CardCollapse";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import PenyalurLembagaPenerimaBantuanList from "@/Components/TJSL/Components/Forms/LembagaPenyalurBantuan/PenyalurLembagaPenerimaBantuanList";
import LembagaPenerimaBantuanList from "@/Components/TJSL/Components/Forms/Proposal/LembagaPenerimaBantuanList";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import SearchLdap from "@/Components/TJSL/Components/LDAP/SearchLdap";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useState } from "react";

const Stakeholder = [
    { value: "umum", label: "Umum" },
    { value: "kementerian", label: "Kementerian" },
    { value: "dpr", label: "DPR" },
];

interface FormState {
    proposal_id: number;
    nomor_proposal: string;
}

interface FormLembagaPenyalurBantuan {
    nama_lembaga_penyalur_bantuan: string;
    alamat_lembaga_penyalur_bantuan: string;
    npwp_lembaga_penyalur_bantuan: string;
    nib_lembaga_penyalur_bantuan: string;
    nama_akun_rekening_lembaga_penyalur_bantuan: string;
    nomor_rekening_lembaga_penyalur_bantuan: string;
    nama_bank_lembaga_penyalur_bantuan: string;
    nama_pic_pt_smi: string;
    alasan_pesetujuan_proposal: string;
    deskripsi_lembaga_penyalur_bantuan: string;
}

const Create = () => {
    const { props } = usePage();
    const [selectedStakeholder, setSelectedStakeholder] = useState("");
    const [formState, setFormState] = useState<FormState>({
        proposal_id: 0,
        nomor_proposal: "",
    });
    const [formLembagaPenyalurBantuan, setFormLembagaPenyalurBantuan] =
        useState<FormLembagaPenyalurBantuan>({
            nama_lembaga_penyalur_bantuan: "",
            alamat_lembaga_penyalur_bantuan: "",
            npwp_lembaga_penyalur_bantuan: "",
            nib_lembaga_penyalur_bantuan: "",
            nama_akun_rekening_lembaga_penyalur_bantuan: "",
            nomor_rekening_lembaga_penyalur_bantuan: "",
            nama_bank_lembaga_penyalur_bantuan: "",
            nama_pic_pt_smi: "",
            alasan_pesetujuan_proposal: "",
            deskripsi_lembaga_penyalur_bantuan: "",
        });
    const [errors, setErrors] = useState({
        proposal_id: "",
        nomor_proposal: "",
        nama_lembaga_penyalur_bantuan: "",
        alamat_lembaga_penyalur_bantuan: "",
        npwp_lembaga_penyalur_bantuan: "",
        nib_lembaga_penyalur_bantuan: "",
        nama_akun_rekening_lembaga_penyalur_bantuan: "",
        nomor_rekening_lembaga_penyalur_bantuan: "",
        nama_bank_lembaga_penyalur_bantuan: "",
        nama_pic_pt_smi: "",
        alasan_pesetujuan_proposal: "",
        deskripsi_lembaga_penyalur_bantuan: "",
    });

    const handleChange = (key: keyof FormState) => (value: any) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleLembagaPenyalurChange =
        (key: keyof FormLembagaPenyalurBantuan) => (value: any) => {
            setFormLembagaPenyalurBantuan((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        };

    return (
        <>
            <MainTJSL
                header="Lembaga Penyalur Bantuan"
                title="Data Lembaga Penyalur Bantuan"
                secondTitle="Tambah Baru Lembaga Penyalur Bantuan"
                hasSecondTitle={false}
            >
                <CardForm formTitle="Tambah Baru Lembaga Penyalur Bantuan">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <div className="form-group mb-0">
                                <SelectForm
                                    label="Nomor Proposal"
                                    items={[]}
                                    onChange={handleChange("nomor_proposal")}
                                    placeholderOptions="Pilih nomor proposal"
                                    required={true}
                                    value={formState.nomor_proposal}
                                    errorMessage={errors.nomor_proposal}
                                    addClassLabel="text-primary-pumk fs-8"
                                    addClassSelect="fs-9"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-center">
                        <div
                            className="col-12 py-3 text-center"
                            style={{ overflow: "hidden" }}
                        >
                            <svg
                                width="100.5%"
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
                    </div>
                    {/* Stakeholder */}
                    <CardCollapse title="Stakeholder Pengusul">
                        <div className="row">
                            <div className="col-12 mb-3">
                                <SelectForm
                                    label="Stakeholder Pengusul"
                                    placeholderOptions="Pilih Stakeholder Pengusul"
                                    items={Stakeholder}
                                    onChange={setSelectedStakeholder}
                                    required={true}
                                    value={selectedStakeholder}
                                    errorMessage={null}
                                />
                            </div>
                        </div>

                        {/* Umum */}
                        {selectedStakeholder === "umum" && (
                            <>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_lembaga_penyalur"
                                            label="Nama Pengusul / Lembaga / Kelompok Penyalur"
                                            placeholder="Nama Pengusul"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={""}
                                            errorMessage={null}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic"
                                            label="Nama PIC"
                                            placeholder="Masukkan Nama PIC"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={""}
                                            errorMessage={null}
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic"
                                            label="Nomor Kontak PIC"
                                            placeholder="Masukkan nomor kontak PIC"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={""}
                                            errorMessage={null}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* DPR */}
                        {selectedStakeholder === "dpr" && (
                            <>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <SelectForm
                                            label="Komisi"
                                            placeholderOptions="Masukkan Komisi"
                                            items={Stakeholder}
                                            onChange={() => {}}
                                            required={true}
                                            value={0}
                                            errorMessage={null}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_anggota_pengusul"
                                            label="Nama Anggota Pengusul"
                                            placeholder="Nama Anggota Pengusul"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={""}
                                            errorMessage={null}
                                        />
                                    </div>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <SelectForm
                                            label="Fraksi"
                                            placeholderOptions="Masukkan fraksi"
                                            items={Stakeholder}
                                            onChange={() => {}}
                                            required={true}
                                            value={0}
                                            errorMessage={null}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_lembaga_penyalur"
                                            label="Nama Lembaga Penyalur"
                                            placeholder="Masukkan nama lembaga penyalur"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={""}
                                            errorMessage={null}
                                        />
                                    </div>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic"
                                            label="Nama PIC"
                                            placeholder="Masukkan nama PIC"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={""}
                                            errorMessage={null}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nomor_kontak_pic"
                                            label="Nomor Kontak PIC"
                                            placeholder="Masukkan nomor kontak PIC"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={""}
                                            errorMessage={null}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Kementerian */}
                        {selectedStakeholder === "kementerian" && (
                            <>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <SelectForm
                                            label="Kementerian"
                                            placeholderOptions="Masukkan kementerian"
                                            items={Stakeholder}
                                            onChange={() => {}}
                                            required={true}
                                            value={0}
                                            errorMessage={null}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic_kementerian"
                                            label="Nama PIC Kementerian"
                                            placeholder="Masukkan nama PIC kementerian"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={""}
                                            errorMessage={null}
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nomor_kontak_kementerian"
                                            label="Nomor Kontak Kementerian"
                                            placeholder="Masukkan nomor kontak kementerian"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={""}
                                            errorMessage={null}
                                        />
                                    </div>
                                </div>
                            </>
                        )}
                    </CardCollapse>

                    {/* Lembaga Penyalur Bantuan */}
                    <CardCollapse title="Lembaga Penyalur Bantuan">
                        <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nama Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Nama Lembaga Penyalur Bantuan"
                                    }
                                    name="nama_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nama_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nama_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nama_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Alamat Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Alamat Lembaga Penyalur Bantuan"
                                    }
                                    name="alamat_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "alamat_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.alamat_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.alamat_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="NPWP Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan NPWP Lembaga Penyalur Bantuan"
                                    }
                                    name="npwp_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "npwp_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.npwp_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.npwp_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="NIB Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan NIB Lembaga Penyalur Bantuan"
                                    }
                                    name="nib_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nib_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nib_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nib_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nama Akun Rekening Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Nama Akun Rekening Lembaga Penyalur Bantuan"
                                    }
                                    name="nama_akun_rekening_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nama_akun_rekening_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nama_akun_rekening_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nama_akun_rekening_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nomor Rekening Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Nomor Rekening Lembaga Penyalur Bantuan"
                                    }
                                    name="nomor_rekening_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nomor_rekening_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nomor_rekening_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nomor_rekening_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nama Bank Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Nama Bank Lembaga Penyalur Bantuan"
                                    }
                                    name="nama_bank_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nama_bank_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nama_bank_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nama_bank_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nama PIC PT SMI"
                                    placeholder={"Masukan Nama PIC PT SMI"}
                                    name="nama_pic_pt_smi"
                                    onChange={handleLembagaPenyalurChange(
                                        "nama_pic_pt_smi",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nama_pic_pt_smi
                                    }
                                    required={true}
                                    errorMessage={errors.nama_pic_pt_smi}
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Alasan Persetujuan Proposal"
                                    placeholder={
                                        "Masukan Alasan Persetujuan Proposal"
                                    }
                                    name="alasan_pesetujuan_proposal"
                                    onChange={handleLembagaPenyalurChange(
                                        "alasan_pesetujuan_proposal",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.alasan_pesetujuan_proposal
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.alasan_pesetujuan_proposal
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <TextAreaForm
                                    label="Deskripsi Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan Deskripsi Lembaga Penyalur Bantuan"
                                    name="deskripsi_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "deskripsi_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.deskripsi_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.deskripsi_lembaga_penyalur_bantuan
                                    }
                                    maxLength={500}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    addClass="fs-9"
                                />
                            </div>
                        </div>
                    </CardCollapse>

                    <div className="row justify-content-center">
                        <div
                            className="col-12 text-center"
                            style={{ overflow: "hidden" }}
                        >
                            <svg
                                width="100.5%"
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
                                />
                            </svg>
                        </div>
                    </div>

                    <PenyalurLembagaPenerimaBantuanList />

                    {/* Buttons */}
                    <div className="row">
                        <CancelButton addClass="mr-2 ml-3" />
                        <DraftButton url="" addClass="mr-2" />
                        <SubmitButton data={[]} url="" />
                    </div>
                </CardForm>
            </MainTJSL>
        </>
    );
};

export default Create;
