import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";

interface IFormState {
    id: number;
    nama: string;
    status: string;
}

interface IEditProps {
    details: {
        id: number;
        nama: string;
        status: string;
    };
}

const Edit = ({ details }: IEditProps) => {
    const [formState, setFormState] = useState<IFormState>({
        id: details.id,
        nama: details.nama,
        status: details.status,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama: null,
        status: null,
    });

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

    return (
        <MainTJSL
            header="Partai"
            title="Daftar Partai"
            secondTitle={["Lihat Partai", "Edit Partai"]}
            titleLinks={[
                RouteTJSL.Partai,
                `${RouteTJSL.DetailPartai}/${formState.id}`,
            ]}
        >
            <CardForm formTitle="Edit Partai">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Partai"
                            placeholder={"Masukan nama partai"}
                            name="nama_partai"
                            onChange={handleChange("nama")}
                            value={formState.nama}
                            required={true}
                            errorMessage={errors.nama}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            maxLength={150}
                        />
                    </div>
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
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton
                                addClass="mr-2"
                                redirect={`${RouteTJSL.DetailPartai}/${details.id}`}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "Selesai" }}
                                url={EndPointRouteTJSL.PartaiUpdate}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={["nama", "status"]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
