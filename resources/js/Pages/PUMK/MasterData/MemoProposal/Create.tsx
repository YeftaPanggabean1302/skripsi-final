import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";

const Create = () => {
    return (
        <MainPUMK title="Memo Penyalur" secondTitle="Tambah Baru Memo Penyalur">
            <CardForm formTitle="Tambah Baru Memo Penyalur">
                <></>
                {/* <div className="row justify-content-center">
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama File Memo Penyaluran"
                            placeholder="Masukan nama file memo penyaluran"
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Tahun Penyaluran"
                            placeholder="Masukan tahun penyaluran"
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nomor Memo"
                            placeholder="Masukan nomor memo"
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <TextAreaForm
                            label="Perihal"
                            placeholder="Masukkan Perihal"
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            label="Tanggal Memo"
                            placeholder="Masukkan tanggal memo"
                        />
                    </div>

                    <div className="col-4">
                        <InputForm
                            label="Upload File Memo Penyaluran"
                            placeholder="Masukkan file memo penyaluran"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton addClass="ml-2" />
                            <SubmitButton addClass="ml-2" />
                        </div>
                    </div>
                </div> */}
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
