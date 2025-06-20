import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import ImageShow from "@/Components/TJSL/Components/images/ImageShow";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { image } from "html2canvas/dist/types/css/types/image";
import React, { useState, useEffect } from "react";

interface FormState {
    nama: string;
    created_by?: string;
    updated_by?: string;
    images: File[] | null;
}

const Create = () => {

    const [formState, setFormState] = useState<FormState>({
        nama: "",
        images: null
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama: null,
        images: null,
    });

    const [previewUrl, setPreviewUrl] = useState<string | undefined>(undefined);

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

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            images: selectedFiles, // Update the upload_files in the state
        }));
        if (selectedFiles && selectedFiles.length > 0) {
            const file = selectedFiles[0];
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        } else {
            setPreviewUrl(undefined);
        }
    };

    return (
        <MainTJSL
            header="SDGs"
            title="Daftar SDGs"
            secondTitle="Tambah Baru SDGs"
            titleLinks={[RouteTJSL.Sdgs]}
        >
            <CardForm formTitle="Tambah Baru SDGs">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama SDGs"
                            placeholder={"Masukan SDGs"}
                            name="nama"
                            onChange={handleChange("nama")}
                            value={formState.nama}
                            required={true}
                            errorMessage={errors.nama}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            minLength={1}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <FileInputForms
                            label="Upload Gambar SDGs"
                            onChange={handleFileChange}
                            required={true}
                            acceptTypes="image"
                            errorMessage={errors.images}
                            multiple={false}
                            addClassLabel="text-primary-tjsl fs-8 mt-2"
                        />
                        <ImageShow
                            imageUrl={previewUrl}
                            name="image"
                            maxWidth={200}
                            maxHeight={200}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <SubmitButton
                                data={{ form: formState, status: "Selesai" }}
                                url={EndPointRouteTJSL.SdgsStore}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama",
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

export default Create;
