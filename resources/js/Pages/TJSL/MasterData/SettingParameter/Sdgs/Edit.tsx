import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";
import ImageShow from "@/Components/TJSL/Components/images/ImageShow";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";

interface IFormState {
    id: number;
    nama: string;
    images: File[] | null; // Optional field for uploaded files
    status: string;
}

interface IEditProps {
    details: {
        id: number;
        nama: string;
        images?: File[] | null; // Optional field for uploaded files
        image_url?: string;
        status: string;
    };
}

const Edit = ({ details }: IEditProps) => {
    const [formState, setFormState] = useState<IFormState>({
        id: details.id,
        nama: details.nama,
        images: details.images || null, // Initialize with existing images or null
        status: details.status,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_SDGs: null,
        status: null,
    });

    const [previewUrl, setPreviewUrl] = useState<string | undefined>(
        details.image_url,
    );

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange =
        (key: keyof IFormState) => (value: string | number) => {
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
            setPreviewUrl(details.image_url);
        }
    };

    return (
        <MainTJSL
            header="SDGs"
            title="Daftar SDGs"
            secondTitle={["Lihat Detil Sdgs", "Edit Sdgs"]}
            titleLinks={[
                RouteTJSL.Sdgs,
                `${RouteTJSL.DetailSdgs}/${formState.id}`,
            ]}
        >
            <CardForm formTitle="Edit SDGs">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama SDGs"
                            placeholder={"Masukan nama SDGs"}
                            name="nama_SDGs"
                            onChange={handleChange("nama")}
                            value={formState.nama}
                            required={true}
                            errorMessage={errors.nama_SDGs}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload Gambar SDGs"
                            onChange={handleFileChange}
                            required={true}
                            acceptTypes="image"
                            errorMessage={errors.images}
                            multiple={false}
                            addClassLabel="text-primary-tjsl fs-8 mt-2"
                            maxSize={10}
                        />
                        <ImageShow
                            imageUrl={previewUrl}
                            name="image"
                            maxWidth={200}
                            maxHeight={200}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <SelectForm
                            label="Status"
                            value={formState.status}
                            onChange={handleChange("status")}
                            items={[
                                { value: "Aktif", label: "Aktif" },
                                { value: "Non-Aktif", label: "Non-Aktif" },
                            ]}
                            required={true}
                            errorMessage={errors.status}
                            addClassLabel="text-primary-tjsl fs-8"
                            addClassSelect="fs-9"
                        />
                    </div>
                    <div className="col-6">
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton
                                addClass="mr-2"
                                redirect={`${RouteTJSL.DetailSdgs}/${details.id}`}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "Selesai" }}
                                url={EndPointRouteTJSL.SdgsUpdate}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={["nama", "images", "status"]} // Ensure all required fields are included
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
