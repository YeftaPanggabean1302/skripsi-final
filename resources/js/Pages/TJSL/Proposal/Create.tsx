import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import CardCollapse from "@/Components/TJSL/Components/Cards/CardCollapse";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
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

const Create = () => {
    const { props } = usePage();
    const [selectedStakeholder, setSelectedStakeholder] = useState("");

    return (
        <>
            <MainTJSL
                header="Proposal"
                title=""
                secondTitle=""
                hasSecondTitle={false}
            >
                <CardForm formTitle="Tambah Baru Proposal">
                    {/* Stakeholder */}
                    <CardCollapse title="Stakeholder">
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

                    {/* Proposal */}
                    <CardCollapse title="Proposal">
                        {/* First Section */}
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="tahun"
                                    label="Tahun Usulan Proposal"
                                    placeholder="Masukkan tahun usulan proposal"
                                    type="text"
                                    onChange={() => {}}
                                    required={true}
                                    value={""}
                                    errorMessage={null}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="nomor_proposal"
                                    label="Nomor Proposal"
                                    placeholder="Masukkan nomor proposal"
                                    type="text"
                                    onChange={() => {}}
                                    required={true}
                                    value={""}
                                    errorMessage={null}
                                    readOnly={true}
                                />
                            </div>
                        </div>

                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="nama_lembaga_penyalur_bantuan"
                                    label="Nama Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan nama lembaga penyalur bantuan"
                                    type="text"
                                    onChange={() => {}}
                                    required={true}
                                    value={""}
                                    errorMessage={null}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="email_lembaga_penyalur_bantuan"
                                    label="Email Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan email lembaga penyalur bantuan"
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
                                    name="npwp_lembaga_penyalur_bantuan"
                                    label="NPWP Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan NPWP lembaga penyalur bantuan"
                                    type="text"
                                    onChange={() => {}}
                                    required={true}
                                    value={""}
                                    errorMessage={null}
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="nib_lembaga_penyalur_bantuan"
                                    label="NIB Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan NIB lembaga penyalur bantuan"
                                    type="text"
                                    onChange={() => {}}
                                    required={true}
                                    value={""}
                                    errorMessage={null}
                                    readOnly={true}
                                />
                            </div>
                        </div>

                        {/* Second Section */}
                        <div className="row">
                            <div className="col-12 mb-3">
                                <LembagaPenerimaBantuanList
                                    label="Lembaga Penerima Bantuan"
                                    placeholder="Masukkan lembaga penerima bantuan"
                                    required={true}
                                />
                            </div>
                        </div>

                        {/* Third Section */}
                        <div className="row">
                            <div className="col-12 mb-3">
                                <InputForm
                                    name="judul_proposal"
                                    label="Judul Proposa"
                                    placeholder="Masukkan judul proposal"
                                    type="text"
                                    onChange={() => {}}
                                    required={true}
                                    value={""}
                                    errorMessage={null}
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <SelectForm
                                    label="Tema Proposal"
                                    placeholderOptions="Pilih tema proposal"
                                    items={Stakeholder}
                                    onChange={setSelectedStakeholder}
                                    required={true}
                                    value={selectedStakeholder}
                                    errorMessage={null}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="tanggal_proposal"
                                    label="Tanggal Proposal"
                                    placeholder="Masukkan tanggal proposal"
                                    type="date"
                                    onChange={() => {}}
                                    required={true}
                                    value={""}
                                    errorMessage={null}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 mb-3">
                                <TextAreaForm
                                    label="Deskripsi Singkat Proposal"
                                    placeholder="Masukkan deskripsi singkat proposal"
                                    value={""}
                                    onChange={() => {}}
                                    required={true}
                                    name="deskripsi_proposal"
                                    errorMessage={null}
                                    maxLength={500} // Set maxLength to 500 characters
                                    rows={5} // Set the number of rows for the textarea
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <SelectForm
                                    label="Wilayah"
                                    placeholderOptions="Pilih Wilayah"
                                    items={Stakeholder}
                                    onChange={setSelectedStakeholder}
                                    required={true}
                                    value={selectedStakeholder}
                                    errorMessage={null}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <SelectForm
                                    label="Jumlah Penerima Bantuan"
                                    placeholderOptions="Pilih Jumlah Penerima Bantuan"
                                    items={Stakeholder}
                                    onChange={setSelectedStakeholder}
                                    required={true}
                                    value={selectedStakeholder}
                                    errorMessage={null}
                                />
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-6 mb-3">
                                <SearchLdap
                                    name="email_pic_pt_smi"
                                    label="Email PIC PT SMI"
                                    placeholder="Masukkan email PIC PT SMI"
                                    type="text"
                                    onChange={() => {}}
                                    required={true}
                                    value={""}
                                    errorMessage={null}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    name="nama_pic_pt_smi"
                                    label="Nama PIC PT SMI"
                                    placeholder="Masukkan nama PIC PT SMI"
                                    type="text"
                                    onChange={() => {}}
                                    required={true}
                                    value={""}
                                    errorMessage={null}
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <FileInputForms
                                    label="Dokumen Proposal"
                                    placeholder="Masukkan dokumen proposal"
                                    onChange={() => {}}
                                    required={true}
                                    value={[]}
                                    errorMessage={null}
                                />
                            </div>
                        </div>
                    </CardCollapse>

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
