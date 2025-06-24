import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState, useEffect } from "react";

interface FormState {
    nama_tema: string;
    created_by?: string;
    updated_by?: string;
}

const Create = () => {

    const [formState, setFormState] = useState<FormState>({
        nama_tema: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_tema: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    return (
        <MainTJSL
            header="Tema"
            title="Daftar Tema"
            secondTitle="Tambah Baru Tema"
            titleLinks={[RouteTJSL.Tema]}
        >
            <CardForm formTitle="Tambah Baru Tema">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Tema"
                            placeholder={"Masukan Tema"}
                            name="nama_tema"
                            onChange={handleChange("nama_tema")}
                            value={formState.nama_tema}
                            required={true}
                            errorMessage={errors.nama_tema}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6"></div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <SubmitButton
                                data={{ form: formState, status: "Selesai" }}
                                url={EndPointRouteTJSL.TemaStore}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama_tema",
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Create;
